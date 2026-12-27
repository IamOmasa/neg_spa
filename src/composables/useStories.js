import { ref } from 'vue'
import { loadStories } from '@/services/stories'

// Shared by every page, so stories are fetched once per visit.
const stories = ref([])
const loading = ref(true)
const failed = ref(false)
let request = null

export function useStories() {
  request ??= loadStories()
    .then((result) => {
      stories.value = result.stories
      failed.value = result.failed
      // Try Contentful again on the next page if it could not be reached this time.
      if (result.failed) request = null
    })
    .catch((error) => {
      request = null
      failed.value = true
      console.error('Could not load stories:', error)
    })
    .finally(() => {
      loading.value = false
    })

  return { stories, loading, failed }
}
