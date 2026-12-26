<script setup lang="ts">
import { formatArticleDate } from '~/utils/dates'
import { buildSeoMeta } from '~/utils/seo'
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

useSeoMeta(
  buildSeoMeta({
    title: `${article.value.title} | Kenneth Jimmy`,
    description: article.value.intro,
    path: `/shelf/${slug.value}`,
    image: article.value.cover || undefined,
    type: 'article',
    publishedTime: article.value.date,
  }),
)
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
      <img
        v-if="article.authorAvatar"
        :src="article.authorAvatar"
        :alt="authorName"
        width="64"
        height="64"
        class="h-16 w-16 rounded-full object-cover shrink-0 bg-light"
      >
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
          class="text-sm text-gray-body/80 dark:text-gray-400"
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
        :to="`/shelf/topics/${slugifyTag(tag)}`"
        class="inline-block rounded-full bg-secondary px-3.5 py-1 text-xs font-medium uppercase tracking-wide text-white hover:bg-prime transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime"
      >
        {{ tag }}
      </NuxtLink>
    </div>

    <div
      v-if="article.cover"
      class="mt-8"
    >
      <img
        :src="article.cover"
        :alt="article.title"
        width="960"
        height="540"
        loading="eager"
        class="w-full h-auto rounded-lg object-cover shadow-sm"
      >
    </div>

    <div class="mt-9 shelf-prose">
      <ContentRenderer :value="article" />
    </div>

    <div class="mt-12 pt-6 border-t border-gray-200 dark:border-gray-700">
      <NuxtLink
        to="/shelf"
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
