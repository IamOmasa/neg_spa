import { BLOCKS, INLINES, MARKS } from '@contentful/rich-text-types'
import { h } from 'vue'
import { RouterLink } from 'vue-router'
import AppImage from '@/components/AppImage.vue'
import { contentfulImage, localImage } from '@/services/images'

// Renders a Contentful Rich Text document as Vue elements (no raw HTML).
// Photos placed one after another in Contentful are shown as a gallery.

const markTags = {
  [MARKS.BOLD]: 'strong',
  [MARKS.ITALIC]: 'em',
  [MARKS.UNDERLINE]: 'u',
  [MARKS.CODE]: 'code',
  [MARKS.SUPERSCRIPT]: 'sup',
  [MARKS.SUBSCRIPT]: 'sub',
  [MARKS.STRIKETHROUGH]: 's',
}

const blockTags = {
  [BLOCKS.PARAGRAPH]: 'p',
  // The page title is the only h1, so headings inside a story start at h2.
  [BLOCKS.HEADING_1]: 'h2',
  [BLOCKS.HEADING_2]: 'h2',
  [BLOCKS.HEADING_3]: 'h3',
  [BLOCKS.HEADING_4]: 'h4',
  [BLOCKS.HEADING_5]: 'h4',
  [BLOCKS.HEADING_6]: 'h4',
  [BLOCKS.UL_LIST]: 'ul',
  [BLOCKS.OL_LIST]: 'ol',
  [BLOCKS.LIST_ITEM]: 'li',
  [BLOCKS.QUOTE]: 'blockquote',
  [BLOCKS.TABLE_ROW]: 'tr',
  [BLOCKS.TABLE_CELL]: 'td',
  [BLOCKS.TABLE_HEADER_CELL]: 'th',
}

export const plainText = (node) => node.value ?? (node.content || []).map(plainText).join('')
const comparable = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, '')
const isPhoto = (node) => node.nodeType === BLOCKS.EMBEDDED_ASSET
const isEmptyParagraph = (node) => node.nodeType === BLOCKS.PARAGRAPH && !plainText(node).trim()

// "kik-farm-community" or "IMG_2041.jpg" is a file name, not a caption.
const looksLikeFileName = (title) => !/\s/.test(title.trim()) && /[-_.\d]/.test(title)

function renderText({ value, marks }) {
  const lines = value.split('\n').flatMap((line, i) => (i ? [h('br'), line] : [line]))
  return marks.reduce(
    (children, { type }) => (markTags[type] ? [h(markTags[type], children)] : children),
    lines,
  )
}

function renderLink(node) {
  const children = renderAll(node.content)
  if (node.nodeType === INLINES.ENTRY_HYPERLINK) {
    const slug = node.data.target?.fields?.slug
    return slug
      ? h(RouterLink, { to: { name: 'story', params: { slug } } }, () => children)
      : children
  }
  const url =
    node.nodeType === INLINES.ASSET_HYPERLINK ? node.data.target?.fields?.file?.url : node.data.uri
  if (!url || !/^(https?:|mailto:|tel:|\/|#)/i.test(url)) return children
  const outside = /^(https?:)?\/\//i.test(url)
  return h('a', { href: url, ...(outside && { target: '_blank', rel: 'noopener' }) }, children)
}

function renderAsset(node, sizes) {
  const fields = node.data.target?.fields
  if (!fields) return null // unpublished or deleted in Contentful
  const { title = '', description = '', file } = fields
  const caption = description || (looksLikeFileName(title) ? '' : title)

  if (file && !file.contentType?.startsWith('image/')) {
    if (file.contentType?.startsWith('video/'))
      return h('video', { src: file.url, controls: true, preload: 'metadata' })
    return h(
      'p',
      h('a', { href: file.url, target: '_blank', rel: 'noopener' }, title || 'Download file'),
    )
  }

  const source = fields.localImage ? localImage(fields.localImage) : contentfulImage(file?.url)
  return h('figure', [
    h(AppImage, { source, alt: caption, sizes }),
    caption && h('figcaption', caption),
  ])
}

function renderNode(node) {
  if (node.nodeType === 'text') return renderText(node)
  if (node.nodeType === BLOCKS.HR) return h('hr')
  if (node.nodeType === BLOCKS.TABLE)
    return h('div', { class: 'table' }, h('table', h('tbody', renderAll(node.content))))
  if ([INLINES.HYPERLINK, INLINES.ENTRY_HYPERLINK, INLINES.ASSET_HYPERLINK].includes(node.nodeType))
    return renderLink(node)
  if (blockTags[node.nodeType]) return h(blockTags[node.nodeType], renderAll(node.content))
  return null
}

function renderAll(nodes) {
  const output = []
  for (let i = 0; i < nodes.length; i++) {
    if (!isPhoto(nodes[i])) {
      output.push(renderNode(nodes[i]))
      continue
    }
    const run = [nodes[i]]
    while (i + 1 < nodes.length && isPhoto(nodes[i + 1])) run.push(nodes[++i])
    const sizes =
      run.length > 1 ? '(max-width: 700px) 92vw, 380px' : '(max-width: 820px) 92vw, 720px'
    output.push(
      h(
        'div',
        { class: ['gallery', { single: run.length === 1 }] },
        run.map((node) => renderAsset(node, sizes)),
      ),
    )
  }
  return output
}

export default function RichText({ document, title }) {
  let nodes = (document?.content || []).filter((node) => !isEmptyParagraph(node))
  // Some stories repeat their title as the first heading; it is already at the top of the page.
  const first = nodes[0]
  if (
    first?.nodeType.startsWith('heading') &&
    comparable(plainText(first)) === comparable(title || '')
  ) {
    nodes = nodes.slice(1)
  }
  return h('div', { class: 'rich-text' }, renderAll(nodes))
}

RichText.props = { document: Object, title: String }
