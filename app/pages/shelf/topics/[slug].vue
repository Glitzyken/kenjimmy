<script setup lang="ts">
import { buildCanonicalLink, buildSeoMeta } from '~/utils/seo'
import { buildJsonLdScript, buildTopicJsonLd } from '~/utils/structured-data'
import { filterPostsByTopic, findTagLabelForSlug } from '~/utils/tags'

const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))

const { data: allArticles } = await useAsyncData('shelf-articles-for-topic', () =>
  queryCollection('shelf')
    .select('path', 'title', 'intro', 'author', 'authorAvatar', 'date', 'tags')
    .order('date', 'DESC')
    .all(),
)

const filteredArticles = computed(() =>
  filterPostsByTopic(allArticles.value ?? [], slug.value),
)

const topicLabel = computed(() =>
  findTagLabelForSlug(allArticles.value ?? [], slug.value) ?? slug.value,
)

if (!filteredArticles.value.length) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Topic not found',
  })
}

const countLabel = computed(() =>
  `${filteredArticles.value.length} ${filteredArticles.value.length === 1 ? 'article' : 'articles'}`,
)

const topicPath = computed(() => `/shelf/topics/${slug.value}/`)

const seoMeta = computed(() =>
  buildSeoMeta({
    title: `${topicLabel.value} | Shelf | Omonigho Kenneth Jimmy`,
    description: `Browse ${countLabel.value} tagged ${topicLabel.value} on Omonigho Kenneth Jimmy's Shelf — technical tutorials and engineering notes.`,
    path: topicPath.value,
  }),
)

useSeoMeta({
  title: () => seoMeta.value.title,
  description: () => seoMeta.value.description,
  ogTitle: () => seoMeta.value.ogTitle,
  ogDescription: () => seoMeta.value.ogDescription,
  ogImage: () => seoMeta.value.ogImage,
  ogImageAlt: () => seoMeta.value.ogImageAlt,
  ogImageWidth: () => seoMeta.value.ogImageWidth,
  ogImageHeight: () => seoMeta.value.ogImageHeight,
  ogImageType: () => seoMeta.value.ogImageType,
  ogUrl: () => seoMeta.value.ogUrl,
  ogType: () => seoMeta.value.ogType,
  ogLocale: () => seoMeta.value.ogLocale,
  twitterCard: () => seoMeta.value.twitterCard,
  twitterTitle: () => seoMeta.value.twitterTitle,
  twitterDescription: () => seoMeta.value.twitterDescription,
  twitterImage: () => seoMeta.value.twitterImage,
  twitterImageAlt: () => seoMeta.value.twitterImageAlt,
  twitterSite: () => seoMeta.value.twitterSite,
  twitterCreator: () => seoMeta.value.twitterCreator,
})

useHead(() => ({
  link: [buildCanonicalLink(topicPath.value)],
  script: [
    buildJsonLdScript(
      buildTopicJsonLd(
        topicLabel.value,
        slug.value,
        seoMeta.value.title,
        seoMeta.value.description,
      ),
      'json-ld-topic',
    ),
  ],
}))
</script>

<template>
  <div class="pt-4 lg:pt-6">
    <SectionHeading
      :title="topicLabel"
      :subtitle="countLabel"
      as="h1"
    />

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
      <ArticleCard
        v-for="article in filteredArticles"
        :key="article.path"
        :article="article"
      />
    </div>

    <div class="mt-10">
      <NuxtLink
        to="/shelf/"
        class="inline-flex items-center gap-2 text-sm font-bold text-secondary dark:text-secondary-light hover:text-prime dark:hover:text-prime transition-colors"
      >
        <AppIcon
          name="arrow-left"
          class="h-3.5 w-3.5"
        />
        <span>Back to all articles</span>
      </NuxtLink>
    </div>
  </div>
</template>
