import { describe, expect, it } from 'vitest'
import { DEFAULT_OG_IMAGE, SITE_URL } from '~/data/site'
import {
  buildArticleJsonLd,
  buildBreadcrumbList,
  buildHomeJsonLd,
  buildJsonLdScript,
  buildPortfolioJsonLd,
  buildResumeJsonLd,
  buildShelfJsonLd,
  buildTopicJsonLd,
  serializeJsonLd,
} from '~/utils/structured-data'

function getNodeByType(graph: Record<string, unknown>, type: string) {
  const nodes = (graph['@graph'] as Array<Record<string, unknown>>) ?? []
  return nodes.find((node) => node['@type'] === type)
}

describe('JSON-LD structured data helpers', () => {
  it('escapes HTML-sensitive characters to prevent script breakout', () => {
    const raw = serializeJsonLd({
      headline: '</script><script>alert("xss")</script> & more',
    })
    expect(raw).not.toContain('</script>')
    expect(raw).not.toContain('<')
    expect(raw).not.toContain('>')
    expect(raw).not.toContain('&')
    expect(JSON.parse(raw)).toEqual({
      headline: '</script><script>alert("xss")</script> & more',
    })
  })

  it('builds a script head entry with application/ld+json type', () => {
    const script = buildJsonLdScript({ '@context': 'https://schema.org' }, 'test-ld')
    expect(script.key).toBe('test-ld')
    expect(script.type).toBe('application/ld+json')
    expect(JSON.parse(script.innerHTML)).toEqual({ '@context': 'https://schema.org' })
  })

  it('builds sequential BreadcrumbList with trailing-slash canonical URLs', () => {
    const crumb = buildBreadcrumbList([
      { name: 'Home', path: '/' },
      { name: 'Shelf', path: '/shelf' },
      { name: 'Redis', path: '/shelf/topics/redis' },
    ])
    expect(crumb['@type']).toBe('BreadcrumbList')
    expect(crumb.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Shelf', item: `${SITE_URL}/shelf/` },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Redis',
        item: `${SITE_URL}/shelf/topics/redis/`,
      },
    ])
  })

  it('builds home graph with WebSite, Person, and ProfilePage', () => {
    const graph = buildHomeJsonLd()
    expect(graph['@context']).toBe('https://schema.org')
    expect(getNodeByType(graph, 'WebSite')?.url).toBe(`${SITE_URL}/`)
    const person = getNodeByType(graph, 'Person')
    expect(person?.name).toBe('Omonigho Kenneth Jimmy')
    expect(person?.alternateName).toEqual(['Kenneth Jimmy', 'Glitzyken'])
    expect(person?.address).toEqual({
      '@type': 'PostalAddress',
      addressLocality: 'Lagos',
      addressCountry: 'NG',
    })
    expect(getNodeByType(graph, 'ProfilePage')?.url).toBe(`${SITE_URL}/`)
  })

  it('builds portfolio, resume, shelf, and topic graphs with breadcrumbs', () => {
    const portfolio = buildPortfolioJsonLd('Portfolio', 'Apps')
    expect(getNodeByType(portfolio, 'CollectionPage')?.url).toBe(`${SITE_URL}/portfolio/`)
    expect(getNodeByType(portfolio, 'BreadcrumbList')).toBeDefined()

    const resume = buildResumeJsonLd('Resume', 'Tech')
    expect(getNodeByType(resume, 'Person')).toBeDefined()
    expect(getNodeByType(resume, 'ProfilePage')?.url).toBe(`${SITE_URL}/resume/`)
    expect(getNodeByType(resume, 'BreadcrumbList')).toBeDefined()

    const shelf = buildShelfJsonLd('Shelf', 'Articles')
    expect(getNodeByType(shelf, 'Blog')?.url).toBe(`${SITE_URL}/shelf/`)
    expect(getNodeByType(shelf, 'BreadcrumbList')).toBeDefined()

    const topic = buildTopicJsonLd('Node.js', 'node-js', 'Node.js | Shelf', 'Posts')
    expect(getNodeByType(topic, 'CollectionPage')?.url).toBe(`${SITE_URL}/shelf/topics/node-js/`)
    const topicItems = (getNodeByType(topic, 'BreadcrumbList')?.itemListElement as unknown[]) ?? []
    expect(topicItems).toHaveLength(3)
  })

  it('builds BlogPosting with fallback image and optional keywords', () => {
    const graph = buildArticleJsonLd({
      title: 'Easy Authentication with Redis',
      description: 'Walkthrough',
      slug: 'easy-auth-redis',
      date: '2022-08-12',
      tags: ['Redis', 'Node.js'],
    })
    const post = getNodeByType(graph, 'BlogPosting')
    expect(post?.url).toBe(`${SITE_URL}/shelf/easy-auth-redis/`)
    expect(post?.image).toBe(`${SITE_URL}${DEFAULT_OG_IMAGE}`)
    expect(post?.datePublished).toBe('2022-08-12')
    expect(post?.keywords).toBe('Redis, Node.js')
    expect((post?.author as Record<string, unknown>)?.name).toBe('Omonigho Kenneth Jimmy')
    expect(getNodeByType(graph, 'BreadcrumbList')).toBeDefined()
  })
})
