<script setup lang="ts">
import { SOCIAL_LINKS } from '~/data/site'
</script>

<template>
  <aside
    aria-label="Social links"
    class="hidden lg:flex flex-col items-center gap-5 pl-8 pr-4 pt-64 shrink-0"
  >
    <a
      :href="SOCIAL_LINKS.linkedin"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn profile"
      class="text-gray-body dark:text-gray-300 hover:text-prime dark:hover:text-prime hover:scale-110 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded"
    >
      <AppIcon
        name="linkedin"
        class="h-5 w-5"
      />
    </a>
    <a
      :href="SOCIAL_LINKS.github"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub profile"
      class="text-gray-body dark:text-gray-300 hover:text-prime dark:hover:text-prime hover:scale-110 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded"
    >
      <AppIcon
        name="github"
        class="h-5 w-5"
      />
    </a>
    <a
      :href="SOCIAL_LINKS.twitter"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Twitter profile"
      class="text-gray-body dark:text-gray-300 hover:text-prime dark:hover:text-prime hover:scale-110 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded"
    >
      <AppIcon
        name="twitter"
        class="h-5 w-5"
      />
    </a>
  </aside>
</template>
