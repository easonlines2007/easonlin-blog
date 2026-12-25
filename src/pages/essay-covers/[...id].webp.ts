import type { APIRoute, GetStaticPaths } from 'astro'
import { resolve } from 'node:path'
import sharp from 'sharp'
import { getEssays } from '@/lib/essays'
import { essayPresentation, essayThumbnailId } from '@/lib/essay-presentation'

// Generate directory covers and smaller thumbnails for the writing page.
export const getStaticPaths = (async () => {
  const [originals, translations] = await Promise.all([getEssays(), getEssays('en')])
  const covers = originals.flatMap((essay) => {
    const { image } = essayPresentation(essay)
    if (image?.src.startsWith('/essays/')) {
      return [{ params: { id: essay.id }, props: { source: image.src, thumbnail: false } }]
    }
    return []
  })

  const thumbnails = new Map<string, string>()
  for (const essay of [...originals, ...translations]) {
    for (const { src } of essayPresentation(essay).gallery) {
      const id = essayThumbnailId(src)
      if (id) thumbnails.set(id, src)
    }
  }
  return [
    ...covers,
    ...Array.from(thumbnails, ([id, source]) => ({
      params: { id },
      props: { source, thumbnail: true }
    }))
  ]
}) satisfies GetStaticPaths

export const GET: APIRoute = async ({ props }) => {
  const source = resolve('public', (props.source as string).slice(1))
  const { thumbnail } = props
  const buffer = await sharp(source)
    .rotate()
    .resize({
      width: thumbnail ? 360 : 880,
      height: thumbnail ? 360 : 550,
      fit: 'inside',
      withoutEnlargement: true
    })
    .webp({ quality: thumbnail ? 74 : 82 })
    .toBuffer()
  return new Response(new Uint8Array(buffer), { headers: { 'Content-Type': 'image/webp' } })
}
