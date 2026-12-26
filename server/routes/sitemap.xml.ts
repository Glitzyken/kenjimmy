import { queryCollection } from '@nuxt/content/server'
import { buildSitemapXml, type SitemapEntry } from '~~/shared/utils/feeds'
import { extractTopics, filterPostsByTopic } from '~~/shared/utils/tags'

export default defineEventHandler(async (event) => {
  const articles = await queryCollection(event, 'shelf').order('date', 'DESC').all()
  const newestArticleDate = articles[0]?.date

  const entries: SitemapEntry[] = [
    { path: '/' },
    { path: '/portfolio/' },
    { path: '/resume/' },
    { path: '/shelf/', lastmod: newestArticleDate },
  ]

  for (const article of articles) {
    entries.push({
      path: article.path,
      lastmod: article.date,
    })
  }

  for (const topic of extractTopics(articles)) {
    const matching = filterPostsByTopic(articles, topic.slug)
    const latestDate = matching[0]?.date
    entries.push({
      path: `/shelf/topics/${topic.slug}/`,
      lastmod: latestDate,
    })
  }

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return buildSitemapXml(entries)
})
