import { toAssetUrl, toCanonicalUrl } from './urls'

export interface SitemapEntry {
  path: string
  lastmod?: string
}

export interface RssItem {
  title: string
  description: string
  path: string
  date: string
  author?: string
  tags?: string[]
}

export interface BuildRssOptions {
  title: string
  description: string
  sitePath: string
  feedPath: string
  language?: string
  items: RssItem[]
}

/**
 * Escapes XML special characters to prevent malformed feeds or XML injection.
 */
export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function parseUtcDate(dateStr: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr.trim())
  if (match) {
    const year = Number(match[1])
    const month = Number(match[2])
    const day = Number(match[3])
    const date = new Date(Date.UTC(year, month - 1, day))
    if (
      Number.isNaN(date.getTime())
      || date.getUTCFullYear() !== year
      || date.getUTCMonth() !== month - 1
      || date.getUTCDate() !== day
    ) {
      return null
    }
    return date
  }
  const fallback = new Date(dateStr)
  return Number.isNaN(fallback.getTime()) ? null : fallback
}

export function toIsoDate(dateStr: string): string | null {
  const date = parseUtcDate(dateStr)
  if (!date) return null
  return date.toISOString().slice(0, 10)
}

export function toRfc822Date(dateStr: string): string | null {
  const date = parseUtcDate(dateStr)
  if (!date) return null
  return date.toUTCString()
}

function isExcludedSitemapPath(path: string): boolean {
  const normalized = path.trim().toLowerCase()
  return (
    normalized === '/404'
    || normalized === '/404/'
    || normalized === '/404.html'
    || normalized.endsWith('/404.html')
  )
}

export function buildSitemapXml(entries: SitemapEntry[]): string {
  const deduped = new Map<string, string | null>()

  for (const entry of entries) {
    if (isExcludedSitemapPath(entry.path)) continue
    const loc = toCanonicalUrl(entry.path)
    const lastmod = entry.lastmod ? toIsoDate(entry.lastmod) : null
    const existing = deduped.get(loc)
    if (existing === undefined) {
      deduped.set(loc, lastmod)
    }
    else if (lastmod && (!existing || lastmod > existing)) {
      deduped.set(loc, lastmod)
    }
  }

  const urlsXml = [...deduped.entries()]
    .map(([loc, lastmod]) => {
      const lastmodTag = lastmod ? `\n    <lastmod>${escapeXml(lastmod)}</lastmod>` : ''
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>${lastmodTag}\n  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`
}

export function buildRssXml(options: BuildRssOptions): string {
  const channelLink = toCanonicalUrl(options.sitePath)
  const feedUrl = toAssetUrl(options.feedPath)
  const language = options.language ?? 'en'

  const sortedItems = [...options.items].sort((a, b) => {
    const timeA = parseUtcDate(a.date)?.getTime() ?? 0
    const timeB = parseUtcDate(b.date)?.getTime() ?? 0
    return timeB - timeA
  })

  const newestPubDate = sortedItems
    .map((item) => toRfc822Date(item.date))
    .find((val): val is string => Boolean(val))

  const lastBuildTag = newestPubDate
    ? `\n    <lastBuildDate>${escapeXml(newestPubDate)}</lastBuildDate>`
    : ''

  const itemsXml = sortedItems
    .map((item) => {
      const link = toCanonicalUrl(item.path)
      const pubDate = toRfc822Date(item.date)
      const pubDateTag = pubDate ? `\n      <pubDate>${escapeXml(pubDate)}</pubDate>` : ''
      const authorTag = item.author
        ? `\n      <dc:creator>${escapeXml(item.author)}</dc:creator>`
        : ''
      const categoryTags = (item.tags ?? [])
        .map((tag) => tag.trim())
        .filter(Boolean)
        .map((tag) => `\n      <category>${escapeXml(tag)}</category>`)
        .join('')

      return [
        '    <item>',
        `      <title>${escapeXml(item.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>${pubDateTag}`,
        `      <description>${escapeXml(item.description)}</description>${authorTag}${categoryTags}`,
        '    </item>',
      ].join('\n')
    })
    .join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    '  <channel>',
    `    <title>${escapeXml(options.title)}</title>`,
    `    <link>${escapeXml(channelLink)}</link>`,
    `    <description>${escapeXml(options.description)}</description>`,
    `    <language>${escapeXml(language)}</language>${lastBuildTag}`,
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
    itemsXml,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n')
}
