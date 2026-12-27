// Copies the built-in KIK Farm stories (text and photos) into Contentful.
//
//   npm run stories:import -- --dry-run   shows what would happen, changes nothing
//   npm run stories:import                does it
//
// Needs VITE_CONTENTFUL_SPACE_ID and CONTENTFUL_MANAGEMENT_TOKEN in .env.
// Safe to run again: stories whose slug is already in Contentful are left alone.
import { readFile } from 'node:fs/promises'
import { builtInStories } from '../src/data/builtInStories.js'
import { blocksToRichText } from '../src/services/storyBlocks.js'

const CONTENT_TYPE = 'blogPost'
const {
  VITE_CONTENTFUL_SPACE_ID: space,
  VITE_CONTENTFUL_ENVIRONMENT: environment = 'master',
  CONTENTFUL_MANAGEMENT_TOKEN: token,
  CONTENTFUL_API_URL: api = 'https://api.contentful.com',
  CONTENTFUL_UPLOAD_URL: uploadApi = 'https://upload.contentful.com',
} = process.env
const dryRun = process.argv.includes('--dry-run')

if (!space || !token) {
  console.error('Add VITE_CONTENTFUL_SPACE_ID and CONTENTFUL_MANAGEMENT_TOKEN to .env first.')
  process.exit(1)
}

const base = `${api}/spaces/${space}/environments/${environment || 'master'}`
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function call(url, { method = 'GET', body, version, headers = {}, raw = false } = {}) {
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(url, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': raw
          ? 'application/octet-stream'
          : 'application/vnd.contentful.management.v1+json',
        ...(version !== undefined && { 'X-Contentful-Version': String(version) }),
        ...headers,
      },
      body: raw ? body : body && JSON.stringify(body),
    })
    if (response.status === 429 && attempt < 8) {
      await wait(attempt * 1000)
      continue
    }
    const text = await response.text()
    const data = text ? JSON.parse(text) : null
    if (response.ok) return data
    if (response.status === 404 && method === 'GET') return null
    const details = data?.details?.errors
      ?.map((e) => `${e.path?.join('.') ?? ''} ${e.details ?? e.name}`)
      .join('; ')
    throw new Error(`${response.status} ${data?.message ?? text}${details ? ` (${details})` : ''}`)
  }
}

const NEEDED_FIELDS = [
  { id: 'title', name: 'Title', type: 'Symbol', required: true },
  { id: 'slug', name: 'Slug', type: 'Symbol', required: true },
  { id: 'excerpt', name: 'Excerpt', type: 'Text' },
  { id: 'category', name: 'Category', type: 'Symbol' },
  { id: 'publishedDate', name: 'Published date', type: 'Date' },
  { id: 'period', name: 'Period label', type: 'Symbol' },
  { id: 'thumbnail', name: 'Thumbnail', type: 'Link', linkType: 'Asset' },
  { id: 'content', name: 'Content', type: 'RichText' },
]

/** Adds any missing fields to the blogPost content type. Existing fields are not changed. */
async function prepareContentType() {
  const url = `${base}/content_types/${CONTENT_TYPE}`
  const current = await call(url)
  const have = new Set(current?.fields.map(({ id }) => id))
  const missing = NEEDED_FIELDS.filter(({ id }) => !have.has(id))
  if (!missing.length) return
  console.log(`Content type "${CONTENT_TYPE}": adding ${missing.map(({ id }) => id).join(', ')}`)
  if (dryRun) return

  const saved = await call(url, {
    method: 'PUT',
    version: current?.sys.version,
    body: {
      name: current?.name ?? 'Blog post',
      description: current?.description ?? '',
      displayField: current?.displayField ?? 'title',
      fields: [
        ...(current?.fields ?? []),
        ...missing.map((field) => ({
          required: false,
          localized: false,
          disabled: false,
          omitted: false,
          ...field,
        })),
      ],
    },
  })
  await call(`${url}/published`, { method: 'PUT', version: saved.sys.version })
}

const assetId = (name) => `kik-photo-${name}`

async function uploadPhoto(name, title, locale) {
  const url = `${base}/assets/${assetId(name)}`
  let asset = await call(url)
  if (asset?.sys.publishedVersion) return

  if (!asset?.fields.file?.[locale]?.url) {
    const file = await readFile(new URL(`../public/img/${name}.webp`, import.meta.url))
    const upload = await call(`${uploadApi}/spaces/${space}/uploads`, {
      method: 'POST',
      body: file,
      raw: true,
    })
    const uploadFrom = { sys: { type: 'Link', linkType: 'Upload', id: upload.sys.id } }
    asset = await call(url, {
      method: 'PUT',
      version: asset?.sys.version,
      body: {
        fields: {
          title: { [locale]: title },
          file: { [locale]: { contentType: 'image/webp', fileName: `${name}.webp`, uploadFrom } },
        },
      },
    })
    await call(`${url}/files/${locale}/process`, { method: 'PUT', version: asset.sys.version })
    for (let tries = 0; !asset.fields.file[locale].url; tries++) {
      if (tries > 30) throw new Error(`Contentful did not finish processing ${name}.webp`)
      await wait(1000)
      asset = await call(url)
    }
  }
  await call(`${url}/published`, { method: 'PUT', version: asset.sys.version })
}

const assetLink = (name) => ({ sys: { type: 'Link', linkType: 'Asset', id: assetId(name) } })

async function importStory(story, locale) {
  const query = new URLSearchParams({
    content_type: CONTENT_TYPE,
    'fields.slug': story.slug,
    limit: '1',
  })
  const found = await call(`${base}/entries?${query}`)
  if (found?.total) return console.log(`  skipped   ${story.title} (already in Contentful)`)
  if (dryRun) return console.log(`  would add ${story.title}`)

  const photos = new Map([[story.cover, story.title]])
  for (const block of story.body) {
    for (const { image, caption } of block.gallery ?? []) photos.set(image, caption)
  }
  for (const [name, title] of photos) await uploadPhoto(name, title, locale)

  const values = {
    title: story.title,
    slug: story.slug,
    excerpt: story.excerpt,
    category: story.category,
    publishedDate: story.publishedDate,
    period: story.period,
    thumbnail: assetLink(story.cover),
    content: blocksToRichText(story.body, assetLink),
  }
  const entry = await call(`${base}/entries`, {
    method: 'POST',
    headers: { 'X-Contentful-Content-Type': CONTENT_TYPE },
    body: {
      fields: Object.fromEntries(
        Object.entries(values).map(([id, value]) => [id, { [locale]: value }]),
      ),
    },
  })
  try {
    await call(`${base}/entries/${entry.sys.id}/published`, {
      method: 'PUT',
      version: entry.sys.version,
    })
    console.log(`  published ${story.title}`)
  } catch (error) {
    throw new Error(`saved as a draft but not published: ${error.message}`, { cause: error })
  }
}

const locales = await call(`${base}/locales`)
if (!locales) {
  console.error('Space or environment not found. Check VITE_CONTENTFUL_SPACE_ID and the token.')
  process.exit(1)
}
const locale = locales.items.find((item) => item.default).code

await prepareContentType()
let problems = 0
for (const story of builtInStories) {
  try {
    await importStory(story, locale)
  } catch (error) {
    problems++
    console.error(`  PROBLEM   ${story.title}: ${error.message}`)
  }
}

if (problems) {
  console.error(`\n${problems} stories need attention in Contentful. The others are done.`)
  process.exitCode = 1
} else if (!dryRun) {
  console.log('\nDone. Now set showBuiltInStories to false in src/config/site.js and deploy.')
}
