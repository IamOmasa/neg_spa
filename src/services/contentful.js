const space = import.meta.env.VITE_CONTENTFUL_SPACE_ID
const accessToken = import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN
const environment = import.meta.env.VITE_CONTENTFUL_ENVIRONMENT || 'master'

export const isContentfulConfigured = Boolean(space && accessToken)

/** Every published entry of a content type, newest first. */
async function fetchEntries(contentType) {
  // Loaded on demand so the SDK does not slow down the first page view.
  const { createClient } = await import('contentful')
  const client = createClient({ space, accessToken, environment, timeout: 10000, retryLimit: 1 })
  const { items } = await client.getEntries({
    content_type: contentType,
    order: ['-sys.createdAt'],
    include: 2,
    limit: 200,
  })
  return items
}

export const fetchBlogPosts = () => fetchEntries('blogPost')
export const fetchProjects = () => fetchEntries('project')
