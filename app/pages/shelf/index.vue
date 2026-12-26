<script setup lang="ts">
import { buildSeoMeta } from '~/utils/seo'

const { data: articles } = await useAsyncData('shelf-articles', () =>
  queryCollection('shelf').order('date', 'DESC').all(),
)

useSeoMeta(
  buildSeoMeta({
    title: 'Shelf | Kenneth Jimmy',
    description: 'Articles and technical tutorials written by Kenneth Jimmy.',
    path: '/shelf',
  }),
)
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
