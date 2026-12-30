import { ref } from 'vue'
import { loadProjects } from '@/services/projects'

const projects = ref([])
const loading = ref(true)
let request = null

/** Projects that were saved in the page when the site was built, shown until Contentful answers. */
export function presetProjects(saved) {
  projects.value = saved
  loading.value = false
}

export function useProjects() {
  if (!import.meta.env.SSR) {
    request ??= loadProjects().then((result) => {
      projects.value = result
      loading.value = false
    })
  }
  return { projects, loading }
}
