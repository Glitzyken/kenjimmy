<script setup lang="ts">
import { BOOKING_URL, CONTACT_EMAIL, SOCIAL_LINKS } from '~/data/site'

const sectionRef = ref<HTMLElement | null>(null)
useSectionReveal(sectionRef)
</script>

<template>
  <section
    ref="sectionRef"
    class="pt-4 pb-6 text-center"
  >
    <h2 class="text-lg sm:text-xl font-bold text-gray-body dark:text-light">
      Keep In Touch
    </h2>

    <p class="mt-6 text-sm sm:text-base font-medium text-secondary dark:text-secondary-light">
      Lagos, Nigeria
    </p>

    <a
      :href="`mailto:${CONTACT_EMAIL}`"
      class="mt-3 inline-block text-xl sm:text-2xl font-bold text-gray-body dark:text-light hover:text-prime dark:hover:text-prime transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded"
    >
      {{ CONTACT_EMAIL }}
    </a>

    <div class="mt-6">
      <a
        :href="BOOKING_URL"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2.5 rounded-full bg-dark dark:bg-prime px-6 py-3 text-sm font-bold text-light dark:text-white shadow-sm hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime"
      >
        <AppIcon
          name="calendar"
          class="h-4 w-4 shrink-0"
        />
        <span>Book a 30-min call</span>
      </a>
    </div>

    <div class="mt-7 flex flex-wrap items-center justify-center gap-6">
      <a
        :href="SOCIAL_LINKS.linkedin"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
        class="text-gray-body dark:text-gray-200 hover:text-prime dark:hover:text-prime hover:scale-110 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded-full"
      >
        <AppIcon
          name="linkedin"
          class="h-6 w-6"
        />
      </a>
      <a
        :href="SOCIAL_LINKS.github"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        class="text-gray-body dark:text-gray-200 hover:text-prime dark:hover:text-prime hover:scale-110 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded-full"
      >
        <AppIcon
          name="github"
          class="h-6 w-6"
        />
      </a>
      <a
        :href="SOCIAL_LINKS.x"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="X profile"
        class="text-gray-body dark:text-gray-200 hover:text-prime dark:hover:text-prime hover:scale-110 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded-full"
      >
        <AppIcon
          name="x"
          class="h-5 w-5"
        />
      </a>
      <a
        :href="SOCIAL_LINKS.telegram"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact on Telegram"
        class="text-gray-body dark:text-gray-200 hover:text-prime dark:hover:text-prime hover:scale-110 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded-full"
      >
        <AppIcon
          name="telegram"
          class="h-6 w-6"
        />
      </a>
      <a
        :href="SOCIAL_LINKS.instagram"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow on Instagram"
        class="text-gray-body dark:text-gray-200 hover:text-prime dark:hover:text-prime hover:scale-110 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded-full"
      >
        <AppIcon
          name="instagram"
          class="h-6 w-6"
        />
      </a>
    </div>
  </section>
</template>
