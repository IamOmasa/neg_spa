<template>
  <div>
    <PageHeader eyebrow="Contact" title="Let's grow your farm together" image="gh-done">
      Tell us about your land, water and crops. We'll reply with practical next steps, starting with
      a site assessment if you need one.
    </PageHeader>

    <section class="section">
      <div class="wrap columns">
        <div>
          <h2>Talk to our team</h2>
          <ul class="details">
            <li>
              <BaseIcon name="phone" />
              <div>
                <span>Phone / WhatsApp</span>
                <a v-for="phone in site.phones" :key="phone.href" :href="phone.href">{{
                  phone.label
                }}</a>
              </div>
            </li>
            <li>
              <BaseIcon name="mail" />
              <div>
                <span>Email</span>
                <a :href="`mailto:${site.email}`">{{ site.email }}</a>
              </div>
            </li>
            <li>
              <BaseIcon name="pin" />
              <div>
                <span>Registered office</span>
                <b>{{ site.office }}</b>
              </div>
            </li>
            <li>
              <BaseIcon name="farm" />
              <div>
                <span>KIK Farm</span>
                <b>{{ site.farm }}</b>
              </div>
            </li>
          </ul>
        </div>

        <form @submit.prevent="sendEmail">
          <div class="pair">
            <label>Full name <input v-model.trim="form.name" autocomplete="name" required /></label>
            <label>
              Phone
              <input
                v-model.trim="form.phone"
                type="tel"
                autocomplete="tel"
                placeholder="+255"
                required
              />
            </label>
          </div>
          <label
            >Email <input v-model.trim="form.email" type="email" autocomplete="email" required
          /></label>
          <label>
            I'm interested in
            <select v-model="form.topic">
              <option v-for="topic in topics" :key="topic">{{ topic }}</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              v-model.trim="form.message"
              rows="5"
              placeholder="Farm location, size, water source, crops and what you'd like help with"
              required
            />
          </label>

          <div class="btn-row">
            <button class="btn btn-forest" type="submit" :disabled="status === 'sending'">
              {{ status === 'sending' ? 'Sending…' : 'Send message' }}
            </button>
            <a class="btn btn-line" :href="whatsappLink()" target="_blank" rel="noopener"
              >Send via WhatsApp</a
            >
          </div>

          <p v-if="status === 'sent'" class="notice" role="status">
            <b>Asante sana!</b> We have your message and will contact you soon.
          </p>
          <p v-else-if="status === 'failed'" class="notice problem" role="alert">
            <b>Your message was not sent.</b> Nothing you typed is lost: press “Send via WhatsApp”,
            or email us at <a :href="`mailto:${site.email}`">{{ site.email }}</a
            >.
          </p>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import BaseIcon from '@/components/BaseIcon.vue'
import PageHeader from '@/components/PageHeader.vue'
import { useInquiry } from '@/composables/useInquiry'
import { usePageMeta } from '@/composables/usePageMeta'
import { site } from '@/config/site'
import { products, services } from '@/data/services'

usePageMeta({
  title: 'Contact',
  description:
    'Call, WhatsApp or write to NeG AgriTechnologies to book a farm assessment in Tanzania.',
})

const topics = [...services, ...products].map(({ title }) => title).concat('Partnership', 'Other')

// Service and product links open this page as /contact?topic=…
const { topic } = useRoute().query
const { form, status, sendEmail, whatsappLink } = useInquiry(
  topics.includes(topic) ? topic : topics[0],
)
</script>

<style scoped>
.columns {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(28px, 4vw, 56px);
  align-items: start;
}

h2 {
  font-size: 28px;
}

.details {
  display: grid;
  gap: 12px;
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
}

.details li {
  display: flex;
  gap: 14px;
  padding: 16px;
  border-radius: 16px;
  background: var(--soft);
}

.details svg {
  margin-top: 2px;
  color: var(--accent);
}

.details span {
  display: block;
  color: var(--mute);
  font-size: 13px;
}

.details a,
.details b {
  display: block;
  font-weight: 600;
  text-decoration: none;
}

.details a {
  padding: 2px 0;
}

form {
  display: grid;
  gap: 14px;
  padding: clamp(20px, 3vw, 34px);
  border: 1px solid var(--line);
  border-radius: 22px;
  background: var(--card);
}

.pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

label {
  display: grid;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
}

input,
select,
textarea {
  width: 100%;
  min-height: 48px;
  padding: 12px 14px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--bg);
  color: var(--ink);
  font: 16px var(--font-body);
}

textarea {
  min-height: 130px;
  resize: vertical;
}

.notice {
  padding: 14px;
  border-radius: 12px;
  background: var(--lime-tint);
}

.problem {
  background: rgba(242, 179, 61, 0.22);
}

@media (max-width: 860px) {
  .columns {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .pair {
    grid-template-columns: 1fr;
  }

  .btn-row .btn {
    flex: 1 1 100%;
  }
}
</style>
