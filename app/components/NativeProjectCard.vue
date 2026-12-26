<script setup lang="ts">
import type { Project } from '~/data/projects'

withDefaults(
  defineProps<{
    project: Project
    showDescription?: boolean
  }>(),
  {
    showDescription: false,
  },
)
</script>

<template>
  <article
    v-if="showDescription"
    class="card-lift flex h-full flex-col overflow-hidden rounded-lg bg-white dark:bg-dark shadow-md hover:shadow-xl"
  >
    <a
      :href="project.link"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="`${project.name} (${project.techUsed})`"
      class="group relative block overflow-hidden bg-[#f9faf0] aspect-[1000/770] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-prime"
    >
      <NuxtImg
        v-if="project.imgUrl"
        :src="project.imgUrl"
        :alt="project.alt || project.name"
        format="webp"
        :width="project.width || 1000"
        :height="project.height || 770"
        sizes="480px sm:640px md:520px"
        loading="lazy"
        decoding="async"
        class="h-full w-full object-cover"
      />
      <div class="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-6 pt-6 sm:px-8 sm:pt-7">
        <span class="text-lg sm:text-xl font-bold text-dark">
          {{ project.name }}
        </span>
        <span class="text-xs sm:text-sm font-medium text-gray-body">
          {{ project.techUsed }}
        </span>
      </div>
    </a>

    <div class="flex flex-1 flex-col justify-between p-5 sm:p-6">
      <div>
        <h3 class="text-lg font-bold leading-snug text-dark dark:text-light">
          {{ project.name }}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-gray-body dark:text-gray-300">
          {{ project.description }}
        </p>
      </div>
      <p class="mt-4 text-xs font-medium text-secondary dark:text-secondary-light">
        {{ project.techUsed }}
      </p>
    </div>
  </article>

  <a
    v-else
    :href="project.link"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="`${project.name} (${project.techUsed})`"
    class="group card-lift relative block overflow-hidden rounded-lg bg-[#f9faf0] shadow-md hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime aspect-[1000/770]"
  >
    <NuxtImg
      v-if="project.imgUrl"
      :src="project.imgUrl"
      :alt="project.alt || project.name"
      format="webp"
      :width="project.width || 1000"
      :height="project.height || 770"
      sizes="480px sm:640px md:520px"
      loading="lazy"
      decoding="async"
      class="h-full w-full object-cover"
    />
    <div class="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-6 pt-6 sm:px-8 sm:pt-7">
      <span class="text-lg sm:text-xl font-bold text-dark">
        {{ project.name }}
      </span>
      <span class="text-xs sm:text-sm font-medium text-gray-body">
        {{ project.techUsed }}
      </span>
    </div>
  </a>
</template>
