import { site } from '@/config/site'
import { fetchBlogPosts, isContentfulConfigured } from './contentful'
import { contentfulImage, localImage } from './images'
import { blocksToRichText } from './storyBlocks'

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })

function fromContentful({ sys, fields }) {
  // publishedDate and period are optional; without them the entry's creation date is used.
  const published = fields.publishedDate || sys.createdAt
  return {
    id: sys.id,
    slug: fields.slug,
    title: fields.title,
    excerpt: fields.excerpt || '',
    category: fields.category || 'KIK Farm',
    published,
    updated: sys.updatedAt || published,
    dateLabel: fields.period || formatDate(published),
    cover: contentfulImage(fields.thumbnail?.fields?.file?.url),
    content: fields.content,
  }
}

function fromBuiltIn(story) {
  return {
    id: story.slug,
    slug: story.slug,
    title: story.title,
    excerpt: story.excerpt,
    category: story.category,
    published: story.publishedDate,
    updated: story.publishedDate,
    dateLabel: story.period,
    cover: localImage(story.cover),
    content: blocksToRichText(story.body, (image, title) => ({
      fields: { title, localImage: image },
    })),
  }
}

async function loadBuiltIn() {
  const { builtInStories } = await import('@/data/builtInStories')
  return builtInStories.map(fromBuiltIn)
}

/**
 * Stories from Contentful, plus the built-in ones when site.showBuiltInStories is on.
 * A Contentful story replaces a built-in story with the same slug. If Contentful
 * cannot be reached, the built-in stories are shown so the page is never blank.
 */
export async function loadStories() {
  let published = []
  let failed = false

  if (isContentfulConfigured) {
    try {
      const entries = await fetchBlogPosts()
      published = entries.filter(({ fields }) => fields.slug && fields.title).map(fromContentful)
    } catch (error) {
      failed = true
      console.error('Could not load stories from Contentful:', error)
    }
  } else {
    failed = true
    console.warn('Contentful is not configured. See README.md.')
  }

  const slugs = new Set(published.map((story) => story.slug))
  const builtIn = site.showBuiltInStories || failed ? await loadBuiltIn() : []
  const stories = [...published, ...builtIn.filter((story) => !slugs.has(story.slug))]
  stories.sort((a, b) => new Date(b.published) - new Date(a.published))
  return { stories, failed: failed && isContentfulConfigured }
}
