import { describe, expect, it } from 'vitest'
import { DEFAULT_OG_IMAGE, SITE_URL } from '~/data/site'
import { buildSeoMeta, toAbsoluteUrl } from '~/utils/seo'

describe('SEO meta builder', () => {
  it('converts relative paths to absolute site URLs', () => {
    expect(toAbsoluteUrl('/portfolio')).toBe(`${SITE_URL}/portfolio`)
    expect(toAbsoluteUrl('og-image.png')).toBe(`${SITE_URL}/og-image.png`)
    expect(toAbsoluteUrl('https://example.com/img.png')).toBe('https://example.com/img.png')
  })

  it('falls back to default OG image when none is supplied', () => {
    const meta = buildSeoMeta({
      title: 'Shelf | Kenneth Jimmy',
      description: 'Articles',
      path: '/shelf',
    })
    expect(meta.ogImage).toBe(`${SITE_URL}${DEFAULT_OG_IMAGE}`)
    expect(meta.twitterImage).toBe(`${SITE_URL}${DEFAULT_OG_IMAGE}`)
    expect(meta.twitterCard).toBe('summary_large_image')
    expect(meta.ogType).toBe('website')
    expect(meta.articlePublishedTime).toBeUndefined()
  })

  it('uses article cover image and published date when provided', () => {
    const meta = buildSeoMeta({
      title: 'Easy Authentication with Redis',
      description: 'Magic links with RedisJSON',
      path: '/shelf/how-redis-can-make-authentication-10x-easy-for-your-users',
      image: '/images/shelf/post/cover.jpg',
      type: 'article',
      publishedTime: '2022-08-12',
    })
    expect(meta.ogImage).toBe(`${SITE_URL}/images/shelf/post/cover.jpg`)
    expect(meta.twitterImage).toBe(`${SITE_URL}/images/shelf/post/cover.jpg`)
    expect(meta.ogType).toBe('article')
    expect(meta.articlePublishedTime).toBe('2022-08-12')
  })
})
