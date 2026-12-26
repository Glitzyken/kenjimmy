import {
  AUTHOR_ALTERNATE_NAMES,
  AUTHOR_DESCRIPTION,
  AUTHOR_JOB_TITLE,
  AUTHOR_NAME,
  CONTACT_EMAIL,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  KNOWN_TECHNOLOGIES,
  PORTRAIT_URL,
  SITE_NAME,
  SOCIAL_LINKS,
} from '~/data/site'
import { toAssetUrl, toCanonicalUrl } from '~~/shared/utils/urls'

const PERSON_ID = `${toCanonicalUrl('/')}#person`
const WEBSITE_ID = `${toCanonicalUrl('/')}#website`

export interface BreadcrumbItem {
  name: string
  path: string
}

export interface ArticleJsonLdInput {
  title: string
  description: string
  slug: string
  date: string
  author?: string
  image?: string | null
  tags?: string[]
}

/**
 * Serializes JSON-LD safely for inline <script type="application/ld+json"> tags,
 * escaping angle brackets and ampersands to prevent script breakout / XSS.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
}

export function buildJsonLdScript(data: Record<string, unknown>, key = 'json-ld') {
  return {
    key,
    type: 'application/ld+json' as const,
    innerHTML: serializeJsonLd(data),
  }
}

export function buildPersonNode(): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: AUTHOR_NAME,
    alternateName: [...AUTHOR_ALTERNATE_NAMES],
    jobTitle: AUTHOR_JOB_TITLE,
    description: AUTHOR_DESCRIPTION,
    url: toCanonicalUrl('/'),
    image: PORTRAIT_URL,
    email: `mailto:${CONTACT_EMAIL}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lagos',
      addressCountry: 'NG',
    },
    sameAs: Object.values(SOCIAL_LINKS),
    knowsAbout: [...KNOWN_TECHNOLOGIES],
  }
}

export function buildWebSiteNode(): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    url: toCanonicalUrl('/'),
    description: DEFAULT_DESCRIPTION,
    inLanguage: 'en',
    author: { '@id': PERSON_ID },
  }
}

export function buildBreadcrumbList(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toCanonicalUrl(item.path),
    })),
  }
}

export function buildHomeJsonLd(): Record<string, unknown> {
  const url = toCanonicalUrl('/')
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildWebSiteNode(),
      buildPersonNode(),
      {
        '@type': 'ProfilePage',
        '@id': `${url}#webpage`,
        url,
        name: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
        inLanguage: 'en',
      },
    ],
  }
}

export function buildPortfolioJsonLd(title: string, description: string): Record<string, unknown> {
  const url = toCanonicalUrl('/portfolio')
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        isPartOf: { '@id': WEBSITE_ID },
        author: { '@id': PERSON_ID },
        inLanguage: 'en',
      },
      buildBreadcrumbList([
        { name: 'Home', path: '/' },
        { name: 'Portfolio', path: '/portfolio' },
      ]),
    ],
  }
}

export function buildResumeJsonLd(title: string, description: string): Record<string, unknown> {
  const url = toCanonicalUrl('/resume')
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPersonNode(),
      {
        '@type': 'ProfilePage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
        inLanguage: 'en',
      },
      buildBreadcrumbList([
        { name: 'Home', path: '/' },
        { name: 'Resume', path: '/resume' },
      ]),
    ],
  }
}

export function buildShelfJsonLd(title: string, description: string): Record<string, unknown> {
  const url = toCanonicalUrl('/shelf')
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${url}#blog`,
        url,
        name: title,
        description,
        isPartOf: { '@id': WEBSITE_ID },
        author: { '@id': PERSON_ID },
        inLanguage: 'en',
      },
      buildBreadcrumbList([
        { name: 'Home', path: '/' },
        { name: 'Shelf', path: '/shelf' },
      ]),
    ],
  }
}

export function buildTopicJsonLd(
  topicLabel: string,
  slug: string,
  title: string,
  description: string,
): Record<string, unknown> {
  const path = `/shelf/topics/${slug}`
  const url = toCanonicalUrl(path)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        isPartOf: { '@id': WEBSITE_ID },
        author: { '@id': PERSON_ID },
        inLanguage: 'en',
      },
      buildBreadcrumbList([
        { name: 'Home', path: '/' },
        { name: 'Shelf', path: '/shelf' },
        { name: topicLabel, path },
      ]),
    ],
  }
}

export function buildArticleJsonLd(input: ArticleJsonLdInput): Record<string, unknown> {
  const path = `/shelf/${input.slug}`
  const url = toCanonicalUrl(path)
  const imageSource = input.image && input.image.trim().length > 0 ? input.image : DEFAULT_OG_IMAGE
  const cleanTags = (input.tags ?? []).map((t) => t.trim()).filter(Boolean)

  const blogPosting: Record<string, unknown> = {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: input.title,
    description: input.description,
    image: toAssetUrl(imageSource),
    datePublished: input.date,
    author: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: input.author || AUTHOR_NAME,
      url: toCanonicalUrl('/'),
    },
    publisher: { '@id': PERSON_ID },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    url,
    inLanguage: 'en',
  }

  if (cleanTags.length > 0) {
    blogPosting.keywords = cleanTags.join(', ')
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPersonNode(),
      blogPosting,
      buildBreadcrumbList([
        { name: 'Home', path: '/' },
        { name: 'Shelf', path: '/shelf' },
        { name: input.title, path },
      ]),
    ],
  }
}
