import { toValue, watchEffect } from 'vue'
import { site } from '@/config/site'

const setMeta = (selector, value) =>
  document.head.querySelector(selector)?.setAttribute('content', value)

/** Sets the browser tab title and the description used by search engines. */
export function usePageMeta(source) {
  watchEffect(() => {
    const { title, description = site.description } = toValue(source)
    const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | Smart farming in Tanzania`
    document.title = fullTitle
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', fullTitle)
    setMeta('meta[property="og:description"]', description)
  })
}
