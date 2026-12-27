import { fetchProjects, isContentfulConfigured } from './contentful'
import { contentfulImage, localImage } from './images'

const fromContentful = ({ sys, fields }) => ({
  id: sys.id,
  title: fields.title,
  category: fields.category,
  client: fields.client,
  summary: fields.summary,
  photo: contentfulImage(fields.photo?.fields?.file?.url),
  position: fields.position ?? 0,
})

async function loadBuiltIn() {
  const { projects } = await import('@/data/projects')
  return projects.map(({ image, ...project }) => ({
    ...project,
    id: project.title,
    photo: image ? localImage(image) : null,
  }))
}

/**
 * Projects from Contentful. Those without a position come first, newest at the top,
 * then 1, 2, 3… If Contentful cannot be reached, the built-in projects are shown.
 */
export async function loadProjects() {
  if (isContentfulConfigured) {
    try {
      const entries = await fetchProjects()
      if (entries.length) {
        return entries.map(fromContentful).sort((a, b) => a.position - b.position)
      }
    } catch (error) {
      console.error('Could not load projects from Contentful:', error)
    }
  }
  return loadBuiltIn()
}
