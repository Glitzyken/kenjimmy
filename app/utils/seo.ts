import { DEFAULT_OG_IMAGE, SITE_URL } from '~/data/site'

export interface SeoMetaInput {
  title: string
  description: string
  path: string
  image?: string | null
  type?: 'website' | 'article'
  publishedTime?: string
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl
  }
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${SITE_URL}${normalizedPath}`
}

export function buildSeoMeta(input: SeoMetaInput) {
  const imageSource = input.image && input.image.trim().length > 0 ? input.image : DEFAULT_OG_IMAGE
  const ogImage = toAbsoluteUrl(imageSource)
  const ogUrl = toAbsoluteUrl(input.path)
  const ogType = input.type ?? 'website'

  const meta: Record<string, string> = {
    title: input.title,
    description: input.description,
    ogTitle: input.title,
    ogDescription: input.description,
    ogImage,
    ogUrl,
    ogType,
    twitterCard: 'summary_large_image',
    twitterTitle: input.title,
    twitterDescription: input.description,
    twitterImage: ogImage,
  }

  if (input.publishedTime && ogType === 'article') {
    meta.articlePublishedTime = input.publishedTime
  }

  return meta
}
