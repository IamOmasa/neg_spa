<template>
  <footer class="footer">
    <div class="wrap columns">
      <div>
        <div class="logo">
          <img
            :src="publicPath('img/neg-logo.png')"
            alt="NeG AgriTechnologies"
            width="93"
            height="38"
            loading="lazy"
          />
        </div>
        <p class="intro">Smart agriculture services for Tanzania and Africa, proven at KIK Farm.</p>
        <p>
          <a :href="site.instagram.href" target="_blank" rel="noopener"
            >Instagram · {{ site.instagram.label }}</a
          >
        </p>
      </div>

      <div>
        <h2>Explore</h2>
        <ul>
          <li v-for="item in mainNav" :key="item.to">
            <RouterLink :to="item.to">{{ item.label }}</RouterLink>
          </li>
          <li><RouterLink to="/quote">Get a quote</RouterLink></li>
          <li><RouterLink to="/team">Team</RouterLink></li>
        </ul>
      </div>

      <div>
        <h2>Services</h2>
        <ul>
          <li v-for="service in services" :key="service.slug">
            <RouterLink :to="`/services/${service.slug}`">{{ service.title }}</RouterLink>
          </li>
        </ul>
      </div>

      <div>
        <h2>Contact</h2>
        <ul>
          <li v-for="phone in site.phones" :key="phone.href">
            <a :href="phone.href">{{ phone.label }}</a>
          </li>
          <li>
            <a :href="`mailto:${site.email}`">{{ site.email }}</a>
          </li>
          <li>{{ site.office }}</li>
          <li><a :href="site.kikFarmApp" target="_blank" rel="noopener">KIK Farm Manage app</a></li>
        </ul>
      </div>
    </div>

    <div class="wrap">
      <div class="legal">
        <span>© {{ year }} {{ site.name }}. All rights reserved.</span>
        <span>Morogoro · Dodoma · Tanzania</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { mainNav } from '@/config/navigation'
import { site } from '@/config/site'
import { services } from '@/data/services'
import { publicPath } from '@/services/images'

const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  margin-top: clamp(48px, 6vw, 80px);
  padding: 48px 0 24px;
  background: var(--forest-deep);
  color: var(--forest-text);
  font-size: 15px;
}

.columns {
  display: grid;
  grid-template-columns: 1.4fr repeat(3, 1fr);
  gap: 28px;
}

.logo {
  display: inline-block;
  margin-bottom: 12px;
  padding: 8px 12px;
  border-radius: 12px;
  background: #fff;
}

.logo img {
  width: auto;
  height: 38px;
}

.intro {
  max-width: 34ch;
  margin-bottom: 12px;
}

h2 {
  margin-bottom: 10px;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
}

ul {
  display: grid;
  gap: 7px;
  margin: 0;
  padding: 0;
  list-style: none;
}

a {
  text-decoration: none;
}

a:hover {
  color: var(--lime);
}

.legal {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  margin-top: 32px;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 14px;
}

@media (max-width: 1100px) {
  .footer {
    /* Room for the phone tab bar. */
    padding-bottom: calc(96px + env(safe-area-inset-bottom));
  }
}

@media (max-width: 800px) {
  .columns {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 480px) {
  .columns {
    grid-template-columns: 1fr;
  }
}
</style>
