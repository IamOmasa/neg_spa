import { ref } from 'vue'
import { loadStories } from '@/services/stories'

// Shared by every page, so stories are fetched once per visit.
const stories = ref([])
const loading = ref(true)
const failed = ref(false)
let request = null

/** Stories that were saved in the page when the site was built, shown until Contentful answers. */
export function presetStories(saved) {
  stories.value = saved
  loading.value = false
}

async function refresh() {
  try {
    const result = await loadStories()
    failed.value = result.failed
    // Keep a saved story the backup does not have, so an open page never goes blank.
    const kept = result.failed
      ? stories.value.filter(
          ({ slug, content }) => content && !result.stories.some((story) => story.slug === slug),
        )
      : []
    stories.value = [...result.stories, ...kept]
    // Try Contentful again on the next page if it could not be reached this time.
    if (result.failed) request = null
  } catch (error) {
    request = null
    failed.value = true
    console.error('Could not load stories:', error)
  } finally {
    loading.value = false
  }
}

export function useStories() {
  if (!import.meta.env.SSR) request ??= refresh()
  return { stories, loading, failed }
}
