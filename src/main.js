import { createWebHistory } from 'vue-router'
import '@fontsource-variable/inter'
import '@fontsource-variable/manrope'
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import { createSite } from './app'
import { presetProjects } from './composables/useProjects'
import { presetStories } from './composables/useStories'

const root = document.getElementById('app')
// Set by scripts/prerender.mjs, and removed by the script in index.html if it is another page.
const prerendered = 'page' in root.dataset
const saved = JSON.parse(document.getElementById('page-state').textContent || '{}')
if (prerendered && saved.stories) presetStories(saved.stories)
if (prerendered && saved.projects) presetProjects(saved.projects)

const { app, router } = createSite(createWebHistory(import.meta.env.BASE_URL), prerendered)
router.isReady().then(() => app.mount(root))
