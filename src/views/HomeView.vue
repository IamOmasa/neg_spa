<template>
  <div>
    <div class="wrap bento">
      <section class="tile hero">
        <AppImage
          class="photo"
          name="gh-done"
          alt="The KIK Farm greenhouse beside a habanero field"
          sizes="(max-width: 1000px) 92vw, 940px"
          eager
        />
        <div class="hero-text">
          <span class="tag">Smart agriculture · Tanzania</span>
          <h1>Smart farming, proven on our own soil</h1>
          <p>
            We find water, design irrigation, build farm infrastructure and manage greenhouses,
            using methods we first proved at KIK Farm in Dodoma.
          </p>
          <div class="btn-row">
            <RouterLink class="btn btn-lime" to="/services">Explore services</RouterLink>
            <RouterLink class="btn btn-ghost" to="/contact">Book a farm assessment</RouterLink>
          </div>
        </div>
      </section>

      <div class="stats">
        <StatTile :value="5" label="Greenhouses under NeG management" />
        <StatTile :value="1000" suffix="+" label="Apple trees in orchards we plant and manage" />
        <StatTile
          :value="480"
          suffix="+ kg"
          label="Habanero harvested at KIK Farm in a single day"
        />
      </div>

      <div class="tile video">
        <video
          :src="publicPath('media/neg-summary.mp4')"
          :poster="publicPath('media/neg-summary-poster.webp')"
          controls
          playsinline
          preload="none"
          aria-label="NeG AgriTechnologies in 51 seconds"
        />
      </div>

      <RouterLink class="tile wide" to="/projects">
        <AppImage class="photo" name="cgh-tall" sizes="(max-width: 1000px) 92vw, 620px" />
        <div class="tile-text">
          <span class="tag">Featured project</span>
          <h2>Greenhouses managed by NeG</h2>
          <p>Cucumbers, coloured peppers, melon and cherry tomato, run by NeG for a client →</p>
        </div>
      </RouterLink>

      <a class="tile app" :href="site.kikFarmApp">
        <img :src="publicPath('img/kik-logo.png')" alt="KIK Farm" width="84" height="40" />
        <span>
          <b>KIK Farm Manage app</b>
          Our own farm-management app: records, operations and staff in one place, even offline.
        </span>
        <span class="go">Open the app →</span>
      </a>

      <RouterLink
        class="tile latest"
        :to="latest ? { name: 'story', params: { slug: latest.slug } } : '/stories'"
      >
        <template v-if="latest">
          <AppImage class="photo" :source="latest.cover" sizes="(max-width: 1000px) 92vw, 620px" />
          <div class="tile-text">
            <span class="tag">Latest story</span>
            <h2>{{ latest.title }}</h2>
          </div>
        </template>
      </RouterLink>
    </div>

    <section class="section">
      <div class="wrap">
        <SectionHeading eyebrow="What we do" title="Everything your farm needs, in one partner">
          <RouterLink class="btn btn-line" to="/services">All services →</RouterLink>
        </SectionHeading>
        <div class="quick">
          <RouterLink v-for="service in services" :key="service.title" to="/services">
            <span class="icon-box"><BaseIcon :name="service.icon" /></span>
            <span>
              {{ service.title }}
              <small>{{ service.summary }}</small>
            </span>
          </RouterLink>
          <RouterLink class="ask" to="/contact">
            <span class="icon-box"><BaseIcon name="contact" /></span>
            <span>
              Not sure where to start?
              <small>Tell us about your farm and we'll advise.</small>
            </span>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="section soft">
      <div class="wrap">
        <SectionHeading
          eyebrow="Trusted and featured"
          title="Working with Tanzania's leading institutions"
        >
          <RouterLink class="btn btn-line" to="/about">About NeG →</RouterLink>
        </SectionHeading>
        <RecognitionGrid />
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <SectionHeading eyebrow="KIK Farm blog" title="Stories from the field">
          <RouterLink class="btn btn-line" to="/stories">All stories →</RouterLink>
        </SectionHeading>
        <StoryGrid :stories="stories.slice(1, 4)" :loading="loading" />
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import AppImage from '@/components/AppImage.vue'
import BaseIcon from '@/components/BaseIcon.vue'
import RecognitionGrid from '@/components/RecognitionGrid.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import StatTile from '@/components/StatTile.vue'
import StoryGrid from '@/components/StoryGrid.vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { useStories } from '@/composables/useStories'
import { site } from '@/config/site'
import { services } from '@/data/services'
import { publicPath } from '@/services/images'

usePageMeta({})

// The newest story gets the tile at the top; the next three are listed below.
const { stories, loading } = useStories()
const latest = computed(() => stories.value[0])
</script>

<style scoped>
.bento {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  padding-top: 18px;
}

.tile {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 22px;
  background: var(--forest);
  color: #fff;
  text-decoration: none;
}

.photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}

.tile:hover .photo {
  transform: scale(1.03);
}

.tile-text,
.hero-text {
  position: relative;
  margin-top: auto;
}

.tile-text {
  padding: 70px 22px 22px;
  background: linear-gradient(transparent, rgba(8, 30, 22, 0.88) 55%);
}

.tile-text h2 {
  font-size: 24px;
  line-height: 1.2;
}

.tile-text p {
  margin-top: 6px;
  opacity: 0.92;
}

.hero {
  grid-column: span 3;
  min-height: 520px;
}

.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    90deg,
    rgba(8, 30, 22, 0.9),
    rgba(8, 30, 22, 0.45) 60%,
    rgba(8, 30, 22, 0.1)
  );
}

.hero-text {
  z-index: 1;
  max-width: 660px;
  padding: clamp(24px, 4vw, 48px);
}

.hero-text p {
  margin: 16px 0 24px;
  font-size: 18px;
}

.stats {
  display: grid;
  gap: 14px;
}

.video,
.wide {
  grid-column: span 2;
  min-height: 310px;
}

.video video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.app,
.latest {
  grid-column: span 2;
  min-height: 230px;
}

.app {
  gap: 14px;
  padding: 24px;
  background: var(--lime);
  color: var(--forest);
}

.app img {
  align-self: flex-start;
  width: auto;
  height: 48px;
  padding: 5px 10px;
  border-radius: 10px;
  background: #fff;
}

.app b {
  display: block;
  margin-bottom: 4px;
  font: 800 24px/1.2 var(--font-display);
}

.go {
  margin-top: auto;
  font-weight: 700;
}

.quick {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 12px;
}

.quick a {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--card);
  font-weight: 600;
  line-height: 1.35;
  text-decoration: none;
  transition:
    border-color 0.15s,
    transform 0.15s;
}

.quick a:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.quick small {
  display: block;
  margin-top: 3px;
  color: var(--mute);
  font-size: 13px;
  font-weight: 500;
}

.quick .ask {
  background: var(--soft);
}

@media (max-width: 1000px) {
  .bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hero {
    grid-column: span 2;
    min-height: 480px;
  }

  .stats {
    grid-column: span 2;
    grid-template-columns: repeat(3, 1fr);
  }

  .video {
    min-height: 0;
    aspect-ratio: 16 / 9;
  }
}

@media (max-width: 1000px) and (min-width: 641px) {
  .app,
  .latest {
    grid-column: span 1;
  }
}

@media (max-width: 640px) {
  .stats {
    grid-template-columns: 1fr 1fr;
  }

  .stats > :last-child {
    grid-column: span 2;
  }

  .hero::before {
    background: linear-gradient(rgba(8, 30, 22, 0.35), rgba(8, 30, 22, 0.9) 60%);
  }
}
</style>
