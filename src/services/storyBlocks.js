// Turns the simple blocks in src/data/builtInStories.js into Contentful Rich Text,
// so the website and the import script share a single format.
// `toImage(name, caption)` returns the asset node's `target` for a photo.
const textNode = (value) => ({ nodeType: 'text', value, marks: [], data: {} })
const paragraph = (text) => ({ nodeType: 'paragraph', data: {}, content: [textNode(text)] })

export function blocksToRichText(blocks, toImage) {
  const content = blocks.flatMap((block) => {
    if (typeof block === 'string') return paragraph(block)
    if (block.pull) return { nodeType: 'blockquote', data: {}, content: [paragraph(block.pull)] }
    return block.gallery.map(({ image, caption }) => ({
      nodeType: 'embedded-asset-block',
      data: { target: toImage(image, caption) },
      content: [],
    }))
  })
  return { nodeType: 'document', data: {}, content }
}
