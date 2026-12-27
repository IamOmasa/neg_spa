const CONTENTFUL_WIDTHS = [480, 800, 1200, 1600]

/** Path to a file in /public that also works when the site is hosted in a sub-folder. */
export const publicPath = (path) => import.meta.env.BASE_URL + path.replace(/^\//, '')

/** A photo in public/img. Each has a full-size and a 640px WebP version. */
export function localImage(name) {
  const full = publicPath(`img/${name}.webp`)
  return { src: full, srcset: `${publicPath(`img/${name}-640.webp`)} 640w, ${full} 1440w` }
}

/** A Contentful photo, resized and converted to WebP by Contentful's image service. */
export function contentfulImage(url) {
  if (!url) return null
  const base = url.startsWith('//') ? `https:${url}` : url
  const at = (width) => `${base}?w=${width}&fm=webp&q=72`
  return { src: at(1200), srcset: CONTENTFUL_WIDTHS.map((w) => `${at(w)} ${w}w`).join(', ') }
}
