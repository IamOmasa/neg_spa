// Runs after `vite build`: writes every page as complete HTML, so search engines and
// WhatsApp see its text, title and photo without running JavaScript. Also writes sitemap.xml.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const { loadContent, render, servicePaths, site } = await import('../dist-ssr/entry-server.js')

const template = await readFile(join(dist, 'index.html'), 'utf8')
const assets = JSON.parse(await readFile(join(dist, '.vite/ssr-manifest.json'), 'utf8'))

const escape = (text) =>
  String(text).replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
  )
// Inside a <script> only "<" can end the element early.
const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c')

const headTags = (head) => `<title>${escape(head.title)}</title>
    <meta name="description" content="${escape(head.description)}" />
    <meta name="robots" content="${head.hidden ? 'noindex' : 'index, follow'}" />
    <link rel="canonical" href="${escape(head.url)}" />
    <meta property="og:type" content="${head.type}" />
    <meta property="og:title" content="${escape(head.title)}" />
    <meta property="og:description" content="${escape(head.description)}" />
    <meta property="og:url" content="${escape(head.url)}" />
    <meta property="og:image" content="${escape(head.image)}" />
    <script id="page-data" type="application/ld+json">${head.data ? json(head.data) : ''}</script>`

/** Styles and scripts of the page itself, so it is not shown unstyled first. */
function pageAssets(modules) {
  const files = new Set([...modules].flatMap((id) => assets[id] || []))
  return [...files]
    .filter((file) => !template.includes(file))
    .map((file) => {
      if (file.endsWith('.css')) return `<link rel="stylesheet" href="${file}" />`
      if (file.endsWith('.js')) return `<link rel="modulepreload" crossorigin href="${file}" />`
      return ''
    })
    .filter(Boolean)
    .join('\n    ')
}

/** Replaces exactly one piece of the template, and stops the build if it is not there. */
function fill(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html no longer contains ${pattern}`)
  return html.replace(pattern, () => value)
}

const content = await loadContent()
const lastChange = new Map(content.stories.map((s) => [`/stories/${s.slug}`, s.updated]))
const paths = [
  ...['/', '/services', ...servicePaths, '/projects', '/kik-farm', '/stories'],
  ...lastChange.keys(),
  ...['/about', '/team', '/quote', '/contact'],
]

for (const path of paths) {
  const { html, state, head, modules } = await render(path, content)
  let page = fill(template, /<!--head-->[\s\S]*<!--\/head-->/, `${headTags(head)}`)
  page = fill(page, /<\/head>/, `  ${pageAssets(modules)}\n  </head>`)
  page = fill(page, /<div id="app"><\/div>/, `<div id="app" data-page="${path}">${html}</div>`)
  page = fill(page, /(?<=<script id="page-state" type="application\/json">)/, json(state))
  const file = join(dist, path === '/' ? 'index.html' : `${path}.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page)
}

const urls = paths.map((path) => {
  const date = lastChange.get(path)
  return `  <url><loc>${escape(site.url + path)}</loc>${date ? `<lastmod>${date.slice(0, 10)}</lastmod>` : ''}</url>`
})
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
)

await rm(join(dist, '.vite'), { recursive: true })
await rm(join(root, 'dist-ssr'), { recursive: true })
console.log(`Wrote ${paths.length} complete pages and sitemap.xml`)
if (content.failed) console.warn('Contentful could not be reached: the backup stories were used.')
