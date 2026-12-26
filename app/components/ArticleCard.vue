<script setup lang="ts">
import { formatCardDate } from '~/utils/dates'

const props = defineProps<{
  article: {
    path: string
    title: string
    intro: string
    author?: string
    authorAvatar?: string
    date: string
  }
}>()

const slug = computed(() => props.article.path.split('/').filter(Boolean).pop() ?? '')
const formattedDate = computed(() => formatCardDate(props.article.date))
const authorName = computed(() => props.article.author || 'Kenneth Jimmy')
</script>

<template>
  <article class="h-full">
    <NuxtLink
      :to="`/shelf/${slug}/`"
      class="card-lift flex h-full flex-col justify-between gap-8 rounded-lg bg-white dark:bg-dark p-6 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.35)] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime"
    >
      <div>
        <h2 class="text-xl sm:text-[1.35rem] font-bold leading-snug text-gray-body dark:text-light mb-3">
          {{ article.title }}
        </h2>
        <p class="text-[0.95rem] leading-relaxed text-gray-body/90 dark:text-gray-300">
          {{ article.intro }}
        </p>
      </div>

      <div class="flex items-center gap-3 pt-2">
        <NuxtImg
          v-if="article.authorAvatar"
          :src="article.authorAvatar"
          :alt="authorName"
          format="webp"
          width="40"
          height="40"
          sizes="40px"
          loading="lazy"
          decoding="async"
          class="h-10 w-10 rounded-full object-cover shrink-0 bg-light"
        />
        <span
          v-else
          class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-prime/15 text-prime font-bold text-sm shrink-0"
          aria-hidden="true"
        >
          {{ authorName.slice(0, 1) }}
        </span>

        <div class="min-w-0">
          <p class="text-xs sm:text-sm font-bold text-gray-body dark:text-light leading-tight truncate">
            {{ authorName }}
          </p>
          <time
            :datetime="article.date"
            class="block text-xs text-gray-body/80 dark:text-gray-400 mt-0.5"
          >
            {{ formattedDate }}
          </time>
        </div>
      </div>
    </NuxtLink>
  </article>
</template>
