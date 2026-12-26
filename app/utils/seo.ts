import {
  AUTHOR_NAME,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  TWITTER_HANDLE,
} from '~/data/site'
import { toAssetUrl, toCanonicalUrl } from '~~/shared/utils/urls'

export { toAssetUrl, toCanonicalUrl }

export interface SeoMetaInput {
  title: string
  description: string
  path: string
  image?: string | null
  imageAlt?: string
  type?: 'website' | 'article'
  publishedTime?: string
  author?: string
  tags?: string[]
  robots?: string
}

/**
 * Backward-compatible alias for resolving static assets to absolute URLs.
 */
export function toAbsoluteUrl(pathOrUrl: string): string {
  return toAssetUrl(pathOrUrl)
}

export function buildCanonicalLink(path: string) {
  return {
    rel: 'canonical' as const,
    href: toCanonicalUrl(path),
  }
}

export function buildSeoMeta(input: SeoMetaInput) {
  const usingDefaultImage = !input.image || input.image.trim().length === 0
  const imageSource = usingDefaultImage ? DEFAULT_OG_IMAGE : input.image!.trim()
  const ogImage = toAssetUrl(imageSource)
  const ogImageAlt = input.imageAlt || (usingDefaultImage ? DEFAULT_OG_IMAGE_ALT : input.title)
  const ogUrl = toCanonicalUrl(input.path)
  const ogType = input.type ?? 'website'

  const meta: {
    title: string
    description: string
    ogTitle: string
    ogDescription: string
    ogImage: string
    ogImageAlt: string
    ogImageWidth?: number
    ogImageHeight?: number
    ogImageType?: 'image/png'
    ogUrl: string
    ogType: 'website' | 'article'
    ogLocale: string
    twitterCard: 'summary_large_image'
    twitterTitle: string
    twitterDescription: string
    twitterImage: string
    twitterImageAlt: string
    twitterSite: string
    twitterCreator: string
    articlePublishedTime?: string
    articleAuthor?: string[]
    articleTag?: string[]
    robots?: string
  } = {
    title: input.title,
    description: input.description,
    ogTitle: input.title,
    ogDescription: input.description,
    ogImage,
    ogImageAlt,
    ogUrl,
    ogType,
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: input.title,
    twitterDescription: input.description,
    twitterImage: ogImage,
    twitterImageAlt: ogImageAlt,
    twitterSite: TWITTER_HANDLE,
    twitterCreator: TWITTER_HANDLE,
  }

  if (usingDefaultImage) {
    meta.ogImageWidth = DEFAULT_OG_IMAGE_WIDTH
    meta.ogImageHeight = DEFAULT_OG_IMAGE_HEIGHT
    meta.ogImageType = 'image/png'
  }

  if (ogType === 'article') {
    if (input.publishedTime) {
      meta.articlePublishedTime = input.publishedTime
    }
    meta.articleAuthor = [input.author || AUTHOR_NAME]
    const cleanTags = (input.tags ?? []).map((t) => t.trim()).filter(Boolean)
    if (cleanTags.length > 0) {
      meta.articleTag = cleanTags
    }
  }

  if (input.robots) {
    meta.robots = input.robots
  }

  return meta
}
