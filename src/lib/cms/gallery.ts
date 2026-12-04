import { getPayload } from '../payload'
import { gallerySelects } from '../gallery-selects'
import { getSiteContent } from './site-content'

export type CMSPhotoExif = {
  camera?: string
  focalLength?: string
  aperture?: string
  shutter?: string
  iso?: string
}

export type CMSPhoto = {
  id: string | number
  title: string
  filter: string
  order: number
  featured?: boolean
  palette?: string[]
  exif?: CMSPhotoExif
  image: {
    url: string
    alt: string
    thumbnailUrl?: string
    blurDataURL?: string
    width?: number
    height?: number
  } | null
}

type PhotoDoc = Omit<CMSPhoto, 'palette' | 'image'> & {
  image?: CMSPhoto['image'] | number
  asset?: Partial<NonNullable<CMSPhoto['image']>>
  palette?: { hex: string }[] | null
}

function fromDoc(doc: PhotoDoc): CMSPhoto {
  const upload = typeof doc.image === 'object' && doc.image?.url ? doc.image : null
  const asset = doc.asset?.url
    ? ({ ...doc.asset, url: doc.asset.url, alt: doc.asset.alt || doc.title } as NonNullable<CMSPhoto['image']>)
    : null
  return {
    id: doc.id,
    title: doc.title,
    filter: doc.filter,
    order: doc.order,
    featured: Boolean(doc.featured),
    palette: doc.palette?.length ? doc.palette.map(p => p.hex) : undefined,
    exif: doc.exif?.camera ? doc.exif : undefined,
    image: upload ?? asset,
  }
}

export async function getGallery(): Promise<CMSPhoto[]> {
  try {
    const payload = await getPayload()
    const [result, content] = await Promise.all([
      payload.find({
        collection: 'gallery',
        where: { _status: { equals: 'published' } },
        sort: 'order',
        limit: 1000,
        depth: 1,
      }),
      getSiteContent(),
    ])
    const photos = (result.docs as unknown as PhotoDoc[]).map(fromDoc)
    return content.contentImportedAt ? photos : [...gallerySelects, ...photos]
  } catch {
    return gallerySelects
  }
}

export async function getFeaturedPhotos(): Promise<CMSPhoto[]> {
  return (await getGallery()).filter(photo => photo.featured).slice(0, 6)
}
