import { queryCollection } from '@nuxt/content/server'
import { buildRssXml } from '~~/shared/utils/feeds'

export default defineEventHandler(async (event) => {
  const articles = await queryCollection(event, 'shelf').order('date', 'DESC').all()

  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return buildRssXml({
    title: 'Omonigho Kenneth Jimmy — Shelf',
    description:
      'Technical articles and tutorials by Omonigho Kenneth Jimmy on Redis, Node.js, Nuxt.js, Puppeteer, and software engineering.',
    sitePath: '/shelf/',
    feedPath: '/rss.xml',
    language: 'en',
    items: articles.map((article) => ({
      title: article.title,
      description: article.intro,
      path: article.path,
      date: article.date,
      author: article.author || 'Omonigho Kenneth Jimmy',
      tags: article.tags ?? [],
    })),
  })
})
