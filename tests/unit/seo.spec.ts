import { describe, expect, it } from 'vitest'
import {
  AUTHOR_NAME,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  SITE_URL,
  TWITTER_HANDLE,
} from '~/data/site'
import {
  buildCanonicalLink,
  buildSeoMeta,
  toAbsoluteUrl,
  toAssetUrl,
  toCanonicalUrl,
} from '~/utils/seo'

describe('URL normalization helpers', () => {
  it('enforces trailing slashes on canonical page URLs', () => {
    expect(toCanonicalUrl('/')).toBe(`${SITE_URL}/`)
    expect(toCanonicalUrl('/portfolio')).toBe(`${SITE_URL}/portfolio/`)
    expect(toCanonicalUrl('/portfolio/')).toBe(`${SITE_URL}/portfolio/`)
    expect(toCanonicalUrl('shelf/topics/node-js')).toBe(`${SITE_URL}/shelf/topics/node-js/`)
    expect(toCanonicalUrl('///resume///')).toBe(`${SITE_URL}/resume/`)
  })

  it('strips query strings and hashes from canonical URLs', () => {
    expect(toCanonicalUrl('/portfolio?utm_source=twitter#web')).toBe(`${SITE_URL}/portfolio/`)
    expect(toCanonicalUrl(`${SITE_URL}/shelf?page=2#top`)).toBe(`${SITE_URL}/shelf/`)
  })

  it('normalizes same-origin absolute URLs and preserves external ones', () => {
    expect(toCanonicalUrl(`${SITE_URL}/resume`)).toBe(`${SITE_URL}/resume/`)
    expect(toCanonicalUrl('https://example.com/about')).toBe('https://example.com/about')
  })

  it('resolves asset URLs without appending a trailing slash', () => {
    expect(toAssetUrl('/og-image.png')).toBe(`${SITE_URL}/og-image.png`)
    expect(toAssetUrl('images/ipa-mastery.jpg')).toBe(`${SITE_URL}/images/ipa-mastery.jpg`)
    expect(toAssetUrl('https://example.com/img.png')).toBe('https://example.com/img.png')
    expect(toAbsoluteUrl('/rss.xml')).toBe(`${SITE_URL}/rss.xml`)
  })

  it('builds a canonical link object with trailing slash', () => {
    expect(buildCanonicalLink('/shelf')).toEqual({
      rel: 'canonical',
      href: `${SITE_URL}/shelf/`,
    })
  })
})

describe('SEO meta builder', () => {
  it('falls back to default OG image with dimensions, alt, and Twitter handles', () => {
    const meta = buildSeoMeta({
      title: 'Shelf | Kenneth Jimmy',
      description: 'Articles',
      path: '/shelf',
    })
    expect(meta.ogUrl).toBe(`${SITE_URL}/shelf/`)
    expect(meta.ogImage).toBe(`${SITE_URL}${DEFAULT_OG_IMAGE}`)
    expect(meta.ogImageAlt).toBe(DEFAULT_OG_IMAGE_ALT)
    expect(meta.ogImageWidth).toBe(DEFAULT_OG_IMAGE_WIDTH)
    expect(meta.ogImageHeight).toBe(DEFAULT_OG_IMAGE_HEIGHT)
    expect(meta.ogImageType).toBe('image/png')
    expect(meta.ogLocale).toBe('en_US')
    expect(meta.twitterImage).toBe(`${SITE_URL}${DEFAULT_OG_IMAGE}`)
    expect(meta.twitterImageAlt).toBe(DEFAULT_OG_IMAGE_ALT)
    expect(meta.twitterCard).toBe('summary_large_image')
    expect(meta.twitterSite).toBe(TWITTER_HANDLE)
    expect(meta.twitterCreator).toBe(TWITTER_HANDLE)
    expect(meta.ogType).toBe('website')
    expect(meta.articlePublishedTime).toBeUndefined()
    expect(meta.articleAuthor).toBeUndefined()
  })

  it('uses article cover image, author, tags, and published date when provided', () => {
    const meta = buildSeoMeta({
      title: 'Easy Authentication with Redis',
      description: 'Magic links with RedisJSON',
      path: '/shelf/how-redis-can-make-authentication-10x-easy-for-your-users',
      image: '/images/shelf/post/cover.jpg',
      imageAlt: 'Redis magic link cover',
      type: 'article',
      publishedTime: '2022-08-12',
      tags: ['Redis', 'Node.js', '  '],
    })
    expect(meta.ogUrl).toBe(
      `${SITE_URL}/shelf/how-redis-can-make-authentication-10x-easy-for-your-users/`,
    )
    expect(meta.ogImage).toBe(`${SITE_URL}/images/shelf/post/cover.jpg`)
    expect(meta.ogImageAlt).toBe('Redis magic link cover')
    expect(meta.ogImageWidth).toBeUndefined()
    expect(meta.ogImageType).toBeUndefined()
    expect(meta.twitterImage).toBe(`${SITE_URL}/images/shelf/post/cover.jpg`)
    expect(meta.ogType).toBe('article')
    expect(meta.articlePublishedTime).toBe('2022-08-12')
    expect(meta.articleAuthor).toEqual([AUTHOR_NAME])
    expect(meta.articleTag).toEqual(['Redis', 'Node.js'])
  })

  it('includes robots directive when explicitly supplied', () => {
    const meta = buildSeoMeta({
      title: 'Not Found',
      description: 'Missing page',
      path: '/404',
      robots: 'noindex, nofollow',
    })
    expect(meta.robots).toBe('noindex, nofollow')
  })
})
