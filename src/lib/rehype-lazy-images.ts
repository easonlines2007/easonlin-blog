import { resolve, sep } from 'node:path'
import sharp from 'sharp'

interface Node {
  type: string
  value?: string
  tagName?: string
  properties?: Record<string, unknown>
  children?: Node[]
}

const publicDirectory = resolve('public')
const dimensions = new Map<string, Promise<{ width: number; height: number } | undefined>>()

export function imageDimensions(src: string) {
  if (!src.startsWith('/attachments/') && !src.startsWith('/essays/')) return
  let path: string
  try {
    path = resolve(publicDirectory, `.${decodeURIComponent(src.split(/[?#]/)[0])}`)
  } catch {
    return
  }
  if (!path.startsWith(`${publicDirectory}${sep}`)) return
  let result = dimensions.get(path)
  if (!result) {
    result = sharp(path)
      .metadata()
      .then(({ width, height, orientation }) => {
        if (!width || !height) return
        // Match the browser's EXIF-oriented intrinsic dimensions.
        return orientation && orientation >= 5
          ? { width: height, height: width }
          : { width, height }
      })
      .catch(() => undefined)
    dimensions.set(path, result)
  }
  return result
}

// Only pair consecutive standalone photos. Text and captions always break a row.
function essayRatio(node: Node) {
  if (node.tagName !== 'p' || node.children?.length !== 1) return
  const image = node.children[0]
  const { src, width, height } = image.properties ?? {}
  if (image.tagName !== 'img' || typeof src !== 'string' || !src.startsWith('/essays/')) return
  if (typeof width === 'number' && typeof height === 'number') return width / height
}

function pairPhotos(nodes: Node[]) {
  for (let i = 0; i < nodes.length; i++) {
    const first = essayRatio(nodes[i])
    if (!first) continue
    let j = i + 1
    while (nodes[j]?.type === 'text' && !nodes[j].value?.trim()) j++
    const second = nodes[j] && essayRatio(nodes[j])
    if (!second) continue
    nodes.splice(i, j - i + 1, {
      type: 'element',
      tagName: 'div',
      properties: {
        className: first < 1 && second < 1 ? ['essay-pair', 'portraits'] : ['essay-pair'],
        style: `--columns: ${first}fr ${second}fr; --ratio: ${first + second}`
      },
      children: [nodes[i], nodes[j]]
    })
  }
}

export default function rehypeLazyImages() {
  return async function visit(node: Node): Promise<void> {
    if (node.type === 'element' && node.tagName === 'img') {
      node.properties = { ...node.properties, loading: 'lazy', decoding: 'async' }
      const { src, width, height } = node.properties
      // Reserve space before lazy images load without overriding an author's sizing.
      if (typeof src === 'string' && width == null && height == null) {
        const size = await imageDimensions(src)
        if (size) Object.assign(node.properties, size)
      }
    }
    if (node.children) {
      await Promise.all(node.children.map(visit))
      if (node.type === 'root') pairPhotos(node.children)
    }
  }
}
