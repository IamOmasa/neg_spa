// Used only while building, by scripts/prerender.mjs.
import { createMemoryHistory } from 'vue-router'
import { renderToString } from 'vue/server-renderer'
import { createSite } from './app'
import { presetProjects } from './composables/useProjects'
import { presetStories } from './composables/useStories'
import { services } from './data/services'
import { loadProjects } from './services/projects'
import { loadStories } from './services/stories'

export { site } from './config/site'

export const servicePaths = services.map(({ slug }) => `/services/${slug}`)
export const loadContent = async () => ({
  ...(await loadStories()),
  projects: await loadProjects(),
})

/** What a page needs to start with: story texts are heavy, so only the open story keeps its text. */
function stateFor(path, { stories, projects }) {
  if (path === '/projects') return { projects }
  const cards = stories.map((story) => ({ ...story, content: undefined }))
  if (path === '/') return { stories: cards.slice(0, 4) }
  if (path === '/stories') return { stories: cards }
  const index = stories.findIndex(({ slug }) => path === `/stories/${slug}`)
  if (index < 0) return {}
  return {
    stories: [cards[index - 1], stories[index], cards[index + 1]].filter(Boolean),
  }
}

// Contentful stories can link to each other in a circle, which JSON cannot hold.
// Only what <RichText> shows of a linked story or file is kept.
const plainTarget = (key, value) => {
  if (key !== 'target' || !value?.fields) return value
  const { slug, title, description, file, localImage } = value.fields
  return { fields: slug ? { slug } : { title, description, file, localImage } }
}

export async function render(path, content) {
  const state = JSON.parse(JSON.stringify(stateFor(path, content), plainTarget))
  presetStories(state.stories || [])
  presetProjects(state.projects || [])

  const { app, router } = createSite(createMemoryHistory(import.meta.env.BASE_URL), true)
  await router.push(path)
  await router.isReady()
  const context = {}
  const html = await renderToString(app, context)
  return { html, state, head: context.head, modules: context.modules }
}
