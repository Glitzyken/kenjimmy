<script setup lang="ts">
import { formatArticleDate } from '~/utils/dates'
import { buildCanonicalLink, buildSeoMeta } from '~/utils/seo'
import { buildArticleJsonLd, buildJsonLdScript } from '~/utils/structured-data'
import { slugifyTag } from '~/utils/tags'

const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))

const { data: article } = await useAsyncData(
  () => `shelf-article-${slug.value}`,
  () => queryCollection('shelf').path(`/shelf/${slug.value}`).first(),
  { watch: [slug] },
)

if (!article.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Article not found',
  })
}

const formattedDate = computed(() =>
  article.value ? formatArticleDate(article.value.date) : '',
)

const authorName = computed(() => article.value?.author || 'Kenneth Jimmy')
const articlePath = computed(() => `/shelf/${slug.value}/`)

const seoMeta = computed(() => {
  const item = article.value
  return buildSeoMeta({
    title: item
      ? `${item.title} | Omonigho Kenneth Jimmy`
      : 'Shelf | Omonigho Kenneth Jimmy',
    description: item?.intro ?? '',
    path: articlePath.value,
    image: item?.cover || undefined,
    imageAlt: item?.title,
    type: 'article',
    publishedTime: item?.date,
    author: authorName.value,
    tags: item?.tags ?? [],
  })
})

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
  articlePublishedTime: () => seoMeta.value.articlePublishedTime,
  articleAuthor: () => seoMeta.value.articleAuthor,
  articleTag: () => seoMeta.value.articleTag,
})

useHead(() => ({
  link: [buildCanonicalLink(articlePath.value)],
  script: article.value
    ? [
        buildJsonLdScript(
          buildArticleJsonLd({
            title: article.value.title,
            description: article.value.intro,
            slug: slug.value,
            date: article.value.date,
            author: authorName.value,
            image: article.value.cover || undefined,
            tags: article.value.tags ?? [],
          }),
          'json-ld-article',
        ),
      ]
    : [],
}))
</script>

<template>
  <article
    v-if="article"
    class="pt-4 lg:pt-6 max-w-3xl"
  >
    <h1 class="text-3xl sm:text-4xl lg:text-[2.6rem] font-normal leading-tight text-gray-body dark:text-light">
      {{ article.title }}
    </h1>

    <div class="mt-6 flex items-center gap-4">
      <NuxtImg
        v-if="article.authorAvatar"
        :src="article.authorAvatar"
        :alt="authorName"
        format="webp"
        width="64"
        height="64"
        sizes="64px"
        decoding="async"
        class="h-16 w-16 rounded-full object-cover shrink-0 bg-light"
      />
      <span
        v-else
        class="inline-flex h-16 w-16 items-center justify-center rounded-full bg-prime/15 text-prime font-bold text-xl shrink-0"
        aria-hidden="true"
      >
        {{ authorName.slice(0, 1) }}
      </span>

      <div>
        <p class="text-base font-bold text-gray-body dark:text-light">
          {{ authorName }}
        </p>
        <time
          :datetime="article.date"
          class="text-sm text-gray-body dark:text-gray-400"
        >
          {{ formattedDate }}
        </time>
      </div>
    </div>

    <div
      v-if="article.tags?.length"
      class="mt-5 flex flex-wrap gap-2"
    >
      <NuxtLink
        v-for="tag in article.tags"
        :key="tag"
        :to="`/shelf/topics/${slugifyTag(tag)}/`"
        class="inline-block rounded-full bg-secondary px-3.5 py-1 text-xs font-medium uppercase tracking-wide text-white hover:bg-prime transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime"
      >
        {{ tag }}
      </NuxtLink>
    </div>

    <div
      v-if="article.cover"
      class="mt-8"
    >
      <NuxtImg
        :src="article.cover"
        :alt="article.title"
        format="webp"
        width="960"
        height="480"
        sizes="480px sm:640px md:768px"
        loading="eager"
        fetchpriority="high"
        class="w-full aspect-[2/1] rounded-lg object-cover shadow-sm"
      />
    </div>

    <div class="mt-9 shelf-prose">
      <ContentRenderer :value="article" />
    </div>

    <div class="mt-12 pt-6 border-t border-gray-200 dark:border-gray-700">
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
  </article>
</template>
