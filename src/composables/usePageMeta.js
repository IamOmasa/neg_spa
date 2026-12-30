import { toValue, useSSRContext, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { pageHead } from '@/services/head'

const set = (selector, attribute, value) =>
  document.head.querySelector(selector)?.setAttribute(attribute, value)

function updateDocument(head) {
  document.title = head.title
  set('meta[name="description"]', 'content', head.description)
  set('meta[name="robots"]', 'content', head.hidden ? 'noindex' : 'index, follow')
  set('link[rel="canonical"]', 'href', head.url)
  set('meta[property="og:type"]', 'content', head.type)
  set('meta[property="og:title"]', 'content', head.title)
  set('meta[property="og:description"]', 'content', head.description)
  set('meta[property="og:url"]', 'content', head.url)
  set('meta[property="og:image"]', 'content', head.image)
  document.getElementById('page-data').textContent = head.data ? JSON.stringify(head.data) : ''
}

/**
 * Title, description and share photo of a page, for search engines and link previews.
 * Fields: title, description, image (a name in public/share or a full address),
 * type, data (schema.org items) and hidden (keep the page out of search results).
 */
export function usePageMeta(source) {
  const route = useRoute()
  if (import.meta.env.SSR) {
    useSSRContext().head = pageHead(toValue(source), route.path)
    return
  }
  // The address this page was opened with, also while it fades out.
  const path = route.path.replace(/(.)\/$/, '$1')
  watchEffect(() => updateDocument(pageHead(toValue(source), path)))
}
