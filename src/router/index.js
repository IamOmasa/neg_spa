import { createRouter } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/services', name: 'services', component: () => import('@/views/ServicesView.vue') },
  {
    path: '/services/:slug',
    name: 'service',
    component: () => import('@/views/ServiceView.vue'),
    props: true,
  },
  { path: '/projects', name: 'projects', component: () => import('@/views/ProjectsView.vue') },
  { path: '/kik-farm', name: 'kik-farm', component: () => import('@/views/KikFarmView.vue') },
  { path: '/stories', name: 'stories', component: () => import('@/views/StoriesView.vue') },
  {
    path: '/stories/:slug',
    name: 'story',
    component: () => import('@/views/StoryView.vue'),
    props: true,
  },
  { path: '/about', name: 'about', component: () => import('@/views/AboutView.vue') },
  { path: '/team', name: 'team', component: () => import('@/views/TeamView.vue') },
  { path: '/quote', name: 'quote', component: () => import('@/views/QuoteView.vue') },
  { path: '/contact', name: 'contact', component: () => import('@/views/ContactView.vue') },

  // Links to the old blog keep working.
  { path: '/blog', redirect: '/stories' },
  { path: '/blog/:slug', redirect: ({ params }) => ({ name: 'story', params }) },

  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

export const createSiteRouter = (history) =>
  createRouter({
    history,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) return { el: to.hash, top: 90 }
      // Changing only the ?query (e.g. a filter) keeps the reader's place.
      return to.path === from.path ? false : { top: 0 }
    },
    routes,
  })
