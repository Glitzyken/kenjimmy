<script setup lang="ts">
import { buildCanonicalLink, buildSeoMeta } from '~/utils/seo'
import { buildJsonLdScript, buildShelfJsonLd } from '~/utils/structured-data'

const PAGE_TITLE = 'Shelf | Omonigho Kenneth Jimmy'
const PAGE_DESCRIPTION =
  'Technical articles and tutorials by Omonigho Kenneth Jimmy covering Redis, Prometheus, Grafana, Node.js, Nuxt.js, Vue.js, Puppeteer, and developer learning.'

const { data: articles } = await useAsyncData('shelf-articles', () =>
  queryCollection('shelf')
    .select('path', 'title', 'intro', 'author', 'authorAvatar', 'date', 'tags')
    .order('date', 'DESC')
    .all(),
)

useSeoMeta(
  buildSeoMeta({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: '/shelf/',
  }),
)

useHead({
  link: [buildCanonicalLink('/shelf/')],
  script: [
    buildJsonLdScript(
      buildShelfJsonLd(PAGE_TITLE, PAGE_DESCRIPTION),
      'json-ld-shelf',
    ),
  ],
})
</script>

<template>
  <div class="pt-4 lg:pt-6">
    <SectionHeading
      title="My Articles"
      as="h1"
    />

    <div
      v-if="articles?.length"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
    >
      <ArticleCard
        v-for="article in articles"
        :key="article.path"
        :article="article"
      />
    </div>
    <p
      v-else
      class="text-gray-body dark:text-gray-300"
    >
      No articles published yet.
    </p>
  </div>
</template>
