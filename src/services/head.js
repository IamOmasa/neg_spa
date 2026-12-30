import { site } from '@/config/site'

const absolute = (url) => (url.startsWith('http') ? url : site.url + url)

/**
 * Everything a page puts in <head>, worked out from what it passed to usePageMeta().
 * Used in the browser and, while building, by scripts/prerender.mjs.
 */
export function pageHead(page, path) {
  const { title, description, image, type = 'website', data, hidden } = page
  return {
    title: title ? `${title} | ${site.name}` : `${site.tagline} | ${site.name}`,
    description: description || site.description,
    url: site.url + path,
    // A photo name from public/share, or a full address.
    image: absolute(
      !image ? '/img/share.jpg' : /^http/.test(image) ? image : `/share/${image}.jpg`,
    ),
    type,
    hidden: Boolean(hidden),
    data: data ? { '@context': 'https://schema.org', '@graph': data } : null,
  }
}
