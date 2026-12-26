export interface TopicSummary {
  label: string
  slug: string
  count: number
}

interface TaggedPost {
  tags?: string[] | null
}

/**
 * Converts a display tag to its kebab-case topic URL slug, matching v1.
 * Example: "Node.js" -> "node-js", "junior developer" -> "junior-developer".
 */
export function slugifyTag(tag: string): string {
  return tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function matchesTagSlug(tag: string, slug: string): boolean {
  const normalizedSlug = slugifyTag(slug)
  return normalizedSlug.length > 0 && slugifyTag(tag) === normalizedSlug
}

export function filterPostsByTopic<T extends TaggedPost>(posts: T[], slug: string): T[] {
  return posts.filter((post) =>
    Array.isArray(post.tags) && post.tags.some((tag) => matchesTagSlug(tag, slug)),
  )
}

export function findTagLabelForSlug<T extends TaggedPost>(
  posts: T[],
  slug: string,
): string | null {
  for (const post of posts) {
    if (!Array.isArray(post.tags)) continue
    const match = post.tags.find((tag) => matchesTagSlug(tag, slug))
    if (match) return match
  }
  return null
}

export function extractTopics<T extends TaggedPost>(posts: T[]): TopicSummary[] {
  const map = new Map<string, TopicSummary>()
  for (const post of posts) {
    if (!Array.isArray(post.tags)) continue
    const seenInPost = new Set<string>()
    for (const rawTag of post.tags) {
      const slug = slugifyTag(rawTag)
      if (!slug || seenInPost.has(slug)) continue
      seenInPost.add(slug)
      const existing = map.get(slug)
      if (existing) {
        existing.count += 1
      }
      else {
        map.set(slug, { label: rawTag, slug, count: 1 })
      }
    }
  }
  return [...map.values()].sort((a, b) => a.label.localeCompare(b.label))
}
