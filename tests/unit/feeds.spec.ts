import { describe, expect, it } from 'vitest'
import {
  buildRssXml,
  buildSitemapXml,
  escapeXml,
  toIsoDate,
  toRfc822Date,
} from '~~/shared/utils/feeds'
import { SITE_URL } from '~~/shared/utils/urls'

describe('XML feed and sitemap utilities', () => {
  it('escapes all five XML special characters', () => {
    expect(escapeXml(`A & B < C > "D" 'E'`)).toBe(
      'A &amp; B &lt; C &gt; &quot;D&quot; &apos;E&apos;',
    )
  })

  it('parses UTC dates for ISO and RFC 822 formats and rejects invalid dates', () => {
    expect(toIsoDate('2022-08-12')).toBe('2022-08-12')
    expect(toIsoDate('2022-02-30')).toBeNull()
    expect(toIsoDate('not-a-date')).toBeNull()
    expect(toRfc822Date('2022-08-12')).toBe('Fri, 12 Aug 2022 00:00:00 GMT')
    expect(toRfc822Date('invalid')).toBeNull()
  })

  it('builds a deduplicated sitemap with trailing slashes and excludes 404 routes', () => {
    const xml = buildSitemapXml([
      { path: '/' },
      { path: '/portfolio' },
      { path: '/portfolio/', lastmod: '2026-12-01' },
      { path: '/shelf/post-a', lastmod: '2022-08-12' },
      { path: '/shelf/post-a/', lastmod: '2022-07-01' },
      { path: '/404' },
      { path: '/404.html' },
    ])

    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>')
    expect(xml).toContain(`<loc>${SITE_URL}/</loc>`)
    expect(xml.match(/<loc>https:\/\/kenjimmy\.xyz\/portfolio\/<\/loc>/g)).toHaveLength(1)
    expect(xml).toContain('<lastmod>2026-12-01</lastmod>')
    expect(xml).toContain(`<loc>${SITE_URL}/shelf/post-a/</loc>`)
    expect(xml).toContain('<lastmod>2022-08-12</lastmod>')
    expect(xml).not.toContain('404')
  })

  it('builds valid RSS 2.0 sorted newest-first with escaped content and atom self link', () => {
    const xml = buildRssXml({
      title: 'Kenneth Jimmy — Shelf',
      description: 'Notes & tutorials',
      sitePath: '/shelf',
      feedPath: '/rss.xml',
      language: 'en',
      items: [
        {
          title: 'Older Post',
          description: 'First <test>',
          path: '/shelf/older-post',
          date: '2021-01-23',
          author: 'Kenneth Jimmy',
          tags: ['Nuxt', 'Vue & JS'],
        },
        {
          title: 'Prometheus + Redis = 💘',
          description: 'Daily active users',
          path: '/shelf/prometheus-redis',
          date: '2022-07-01',
          author: 'Kenneth Jimmy',
          tags: ['Redis'],
        },
      ],
    })

    expect(xml).toContain('<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"')
    expect(xml).toContain('<description>Notes &amp; tutorials</description>')
    expect(xml).toContain(`<link>${SITE_URL}/shelf/</link>`)
    expect(xml).toContain(
      `<atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />`,
    )
    expect(xml).toContain('<lastBuildDate>Fri, 01 Jul 2022 00:00:00 GMT</lastBuildDate>')
    expect(xml).toContain('<title>Prometheus + Redis = 💘</title>')
    expect(xml).toContain('<description>First &lt;test&gt;</description>')
    expect(xml).toContain('<category>Vue &amp; JS</category>')
    expect(xml.indexOf('Prometheus + Redis')).toBeLessThan(xml.indexOf('Older Post'))
  })
})
