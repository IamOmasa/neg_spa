import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import { createSiteRouter } from './router'

/** `prerendered`: the page already holds its HTML, so Vue takes it over instead of drawing it again. */
export function createSite(history, prerendered) {
  const app = prerendered ? createSSRApp(App) : createApp(App)
  const router = createSiteRouter(history)
  app.use(router)
  return { app, router }
}
