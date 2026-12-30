<template>
  <div class="page">
    <article v-if="story?.content" class="article">
      <AppImage
        v-if="story.cover"
        class="cover"
        :source="story.cover"
        sizes="(max-width: 860px) 100vw, 820px"
        eager
      />
      <div class="body">
        <RouterLink class="back" to="/stories">← All stories</RouterLink>
        <p class="meta">{{ story.category }} · {{ story.dateLabel }}</p>
        <h1>{{ story.title }}</h1>

        <RichText :document="story.content" :title="story.title" />

        <div class="share">
          <span>Share this story</span>
          <a class="btn btn-line" :href="whatsappLink" target="_blank" rel="noopener">WhatsApp</a>
          <button class="btn btn-line" type="button" @click="share">
            {{ copied ? 'Link copied' : shareLabel }}
          </button>
        </div>

        <nav class="more" aria-label="More stories">
          <RouterLink v-if="older" class="btn btn-line" :to="linkTo(older)"
            >← Older story</RouterLink
          >
          <RouterLink v-if="newer" class="btn btn-forest" :to="linkTo(newer)"
            >Newer story →</RouterLink
          >
          <RouterLink v-else class="btn btn-forest" to="/contact">Work with us →</RouterLink>
        </nav>
      </div>
    </article>

    <div v-else-if="loading || (story && !failed)" class="article loading" role="status">
      Loading story…
    </div>

    <div v-else class="article missing">
      <h1>{{ failed ? 'This story could not be loaded' : 'We could not find that story' }}</h1>
      <p class="lead">
        {{
          failed
            ? 'Please check your connection and try again.'
            : 'It may have been moved or renamed.'
        }}
      </p>
      <RouterLink class="btn btn-forest" to="/stories">See all stories</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import AppImage from '@/components/AppImage.vue'
import RichText from '@/components/RichText'
import { usePageMeta } from '@/composables/usePageMeta'
import { useStories } from '@/composables/useStories'
import { site } from '@/config/site'
import { breadcrumbs } from '@/services/structuredData'

const props = defineProps({ slug: { type: String, required: true } })

const { stories, loading, failed } = useStories()

// Stories are listed newest first.
const index = computed(() => stories.value.findIndex(({ slug }) => slug === props.slug))
const story = computed(() => stories.value[index.value])
const newer = computed(() => stories.value[index.value - 1])
const older = computed(() => stories.value[index.value + 1])
const linkTo = ({ slug }) => ({ name: 'story', params: { slug } })

const pageUrl = computed(() => `${site.url}/stories/${props.slug}`)

usePageMeta(() => {
  if (!story.value) return { title: 'Stories from the field', hidden: !loading.value }
  const { title, excerpt, cover, published, updated } = story.value
  const image = cover?.share
  return {
    title,
    description: excerpt,
    image,
    type: 'article',
    data: [
      {
        '@type': 'BlogPosting',
        headline: title,
        description: excerpt,
        image,
        datePublished: published,
        dateModified: updated,
        mainEntityOfPage: pageUrl.value,
        author: { '@type': 'Organization', name: site.name, url: `${site.url}/` },
        publisher: { '@type': 'Organization', name: site.name, url: `${site.url}/` },
      },
      breadcrumbs([
        ['Stories', '/stories'],
        [title, `/stories/${props.slug}`],
      ]),
    ],
  }
})

const copied = ref(false)
const shareLabel = ref('Copy link')
onMounted(() => {
  if (navigator.share) shareLabel.value = 'Share…'
})

const whatsappLink = computed(
  () => `https://wa.me/?text=${encodeURIComponent(`${story.value.title}\n${pageUrl.value}`)}`,
)

async function share() {
  try {
    if (navigator.share) {
      await navigator.share({ title: story.value.title, url: pageUrl.value })
      return
    }
    await navigator.clipboard.writeText(pageUrl.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2500)
  } catch {
    // The visitor closed the share sheet.
  }
}
</script>

<style scoped>
.page {
  padding: clamp(0px, 3vw, 40px) 0;
  background: var(--soft);
}

.article {
  max-width: 820px;
  margin: 0 auto;
  overflow: hidden;
  border-radius: clamp(0px, 2vw, 22px);
  background: var(--bg);
}

.cover {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.body {
  padding: clamp(22px, 4vw, 48px);
}

.back {
  display: inline-block;
  margin-bottom: 18px;
  padding: 6px 0;
  color: var(--accent);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}

h1 {
  margin: 8px 0 22px;
  font-size: clamp(30px, 4vw, 44px);
}

.share,
.more {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
}

.share {
  margin-top: 28px;
  padding-bottom: 20px;
}

.share span {
  margin-right: auto;
  font-weight: 600;
}

.more {
  justify-content: space-between;
}

.more > :only-child {
  margin-left: auto;
}

.loading,
.missing {
  padding: clamp(60px, 12vw, 130px) 24px;
  text-align: center;
}

.missing .lead {
  margin: 0 auto 22px;
}

/* Story text. :deep() because RichText draws these elements. */
.body :deep(.rich-text) {
  font-size: 17px;
  line-height: 1.7;
}

.body :deep(p),
.body :deep(ul),
.body :deep(ol) {
  max-width: 68ch;
  margin: 0 0 16px;
}

.body :deep(li p) {
  margin-bottom: 6px;
}

.body :deep(.rich-text h2) {
  margin: 34px 0 12px;
  font-size: 28px;
}

.body :deep(.rich-text h3),
.body :deep(.rich-text h4) {
  margin: 28px 0 10px;
  font-size: 21px;
}

.body :deep(.rich-text a) {
  color: var(--accent);
  font-weight: 600;
}

.body :deep(blockquote) {
  margin: 8px 0 22px;
  padding: 4px 0 4px 18px;
  border-left: 4px solid var(--lime);
  font: 700 20px/1.4 var(--font-display);
}

.body :deep(blockquote p) {
  margin: 0;
}

.body :deep(.gallery) {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 10px;
  margin: 8px 0 24px;
}

.body :deep(figure) {
  margin: 0;
}

.body :deep(figure img) {
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 12px;
  object-fit: cover;
}

.body :deep(.gallery.single img) {
  height: auto;
  max-height: 620px;
  aspect-ratio: auto;
}

.body :deep(figcaption) {
  margin-top: 5px;
  color: var(--mute);
  font-size: 13px;
}

.body :deep(video) {
  width: 100%;
  border-radius: 12px;
}

.body :deep(hr) {
  margin: 28px 0;
  border: 0;
  border-top: 1px solid var(--line);
}

.body :deep(.table) {
  overflow-x: auto;
  margin: 8px 0 24px;
}

.body :deep(table) {
  width: 100%;
  border-collapse: collapse;
  font-size: 15px;
}

.body :deep(th),
.body :deep(td) {
  padding: 10px 12px;
  border: 1px solid var(--line);
  text-align: left;
}

.body :deep(td p),
.body :deep(th p) {
  margin: 0;
}
</style>
