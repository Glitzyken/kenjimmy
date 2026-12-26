<script setup lang="ts">
import type { Project } from '~/data/projects'

defineProps<{
  project: Project
}>()
</script>

<template>
  <a
    :href="project.link"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="`${project.name} (${project.techUsed})`"
    class="group card-lift relative block overflow-hidden rounded-lg bg-[#f9faf0] shadow-md hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime aspect-[1000/770]"
  >
    <NuxtImg
      :src="project.imgUrl"
      :alt="project.alt"
      :width="project.width"
      :height="project.height"
      loading="lazy"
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
