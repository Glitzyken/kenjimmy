import { describe, expect, it } from 'vitest'
import {
  extractTopics,
  filterPostsByTopic,
  findTagLabelForSlug,
  matchesTagSlug,
  slugifyTag,
} from '~/utils/tags'

describe('tag slug utilities', () => {
  it('converts tags to kebab-case slugs matching v1 routes', () => {
    expect(slugifyTag('Node.js')).toBe('node-js')
    expect(slugifyTag('junior developer')).toBe('junior-developer')
    expect(slugifyTag('  Nuxt.js  ')).toBe('nuxt-js')
    expect(slugifyTag('GRAFANA')).toBe('grafana')
    expect(slugifyTag('C++ / C#')).toBe('c-c')
    expect(slugifyTag('')).toBe('')
  })

  it('matches tags against normalized slugs', () => {
    expect(matchesTagSlug('Node.js', 'node-js')).toBe(true)
    expect(matchesTagSlug('junior developer', 'Junior Developer')).toBe(true)
    expect(matchesTagSlug('Redis', 'grafana')).toBe(false)
    expect(matchesTagSlug('', '')).toBe(false)
  })

  it('filters posts by topic slug and handles missing tags', () => {
    const posts = [
      { slug: 'a', tags: ['Redis', 'Node.js'] },
      { slug: 'b', tags: ['Nuxt.js'] },
      { slug: 'c', tags: [] },
      { slug: 'd', tags: null },
      { slug: 'e' },
    ]
    expect(filterPostsByTopic(posts, 'node-js').map((p) => p.slug)).toEqual(['a'])
    expect(filterPostsByTopic(posts, 'redis').map((p) => p.slug)).toEqual(['a'])
    expect(filterPostsByTopic(posts, 'missing')).toEqual([])
  })

  it('finds the original display label for a topic slug', () => {
    const posts = [
      { tags: ['Grafana', 'Node.js'] },
      { tags: ['junior developer'] },
    ]
    expect(findTagLabelForSlug(posts, 'node-js')).toBe('Node.js')
    expect(findTagLabelForSlug(posts, 'junior-developer')).toBe('junior developer')
    expect(findTagLabelForSlug(posts, 'unknown')).toBeNull()
  })

  it('extracts unique topics with accurate counts sorted alphabetically', () => {
    const posts = [
      { tags: ['Redis', 'Node.js', 'Redis'] },
      { tags: ['Node.js', 'Grafana'] },
      { tags: [] },
    ]
    expect(extractTopics(posts)).toEqual([
      { label: 'Grafana', slug: 'grafana', count: 1 },
      { label: 'Node.js', slug: 'node-js', count: 2 },
      { label: 'Redis', slug: 'redis', count: 1 },
    ])
  })
})
