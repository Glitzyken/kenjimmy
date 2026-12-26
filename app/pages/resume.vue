<script setup lang="ts">
import { BRAND_GROUPS } from '~/data/brands'
import { buildSeoMeta } from '~/utils/seo'

useSeoMeta(
  buildSeoMeta({
    title: 'Resume | Kenneth Jimmy',
    description: 'Technologies and tools Kenneth Jimmy uses to build web and backend applications.',
    path: '/resume',
  }),
)
</script>

<template>
  <div class="pt-4 lg:pt-6">
    <SectionHeading
      title="Tech I Use"
      as="h1"
    />

    <div class="space-y-8">
      <section
        v-for="group in BRAND_GROUPS"
        :key="group.id"
        class="rounded-md bg-light dark:bg-dark px-6 py-8 sm:px-9 sm:py-9"
      >
        <p class="text-sm sm:text-base italic text-gray-body dark:text-gray-200 mb-7">
          {{ group.intro }}
        </p>

        <div class="flex flex-wrap items-center gap-x-8 gap-y-7 sm:gap-x-10">
          <a
            v-for="brand in group.items"
            :key="brand.name"
            :href="brand.website"
            target="_blank"
            rel="noopener noreferrer"
            :title="brand.name"
            :aria-label="brand.name"
            class="group inline-flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-lg dark:bg-light/90 dark:p-2 transition-transform duration-200 hover:scale-[1.3] focus-visible:scale-[1.3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime motion-reduce:hover:scale-100 motion-reduce:focus-visible:scale-100"
          >
            <img
              v-if="brand.isSvg"
              :src="brand.url"
              :alt="brand.name"
              width="56"
              height="56"
              loading="lazy"
              class="max-h-12 max-w-12 sm:max-h-14 sm:max-w-14 object-contain grayscale opacity-85 group-hover:grayscale-0 group-hover:opacity-100 group-focus-visible:grayscale-0 group-focus-visible:opacity-100 transition-all duration-200"
            >
            <NuxtImg
              v-else
              :src="brand.url"
              :alt="brand.name"
              width="56"
              height="56"
              loading="lazy"
              class="max-h-12 max-w-12 sm:max-h-14 sm:max-w-14 object-contain grayscale opacity-85 group-hover:grayscale-0 group-hover:opacity-100 group-focus-visible:grayscale-0 group-focus-visible:opacity-100 transition-all duration-200"
            />
          </a>
        </div>
      </section>
    </div>
  </div>
</template>
