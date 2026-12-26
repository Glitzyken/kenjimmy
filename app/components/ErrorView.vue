<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    statusCode?: number
    message?: string
    onGoHome?: () => void
  }>(),
  {
    statusCode: 404,
    message: undefined,
    onGoHome: undefined,
  },
)

const isNotFound = computed(() => props.statusCode === 404)
const headingText = computed(() =>
  isNotFound.value ? 'Page Not Found' : 'Something Went Wrong',
)
const bodyText = computed(() => {
  if (isNotFound.value) {
    return 'The page you are looking for might have been moved, renamed, or does not exist.'
  }
  return props.message || 'An unexpected error occurred while loading this page.'
})
</script>

<template>
  <section class="py-12 sm:py-20 lg:py-24 max-w-2xl">
    <p class="text-sm sm:text-base font-bold uppercase tracking-[0.16em] text-prime">
      Error {{ statusCode }}
    </p>

    <h1 class="mt-3 text-4xl sm:text-5xl font-bold leading-tight text-gray-body dark:text-light">
      {{ headingText }}
    </h1>

    <div
      class="mt-4 flex items-center"
      aria-hidden="true"
    >
      <span class="h-2 w-2 rounded-full bg-prime shrink-0" />
      <span class="h-[2.5px] w-28 sm:w-36 bg-prime -ml-0.5" />
    </div>

    <p class="mt-6 text-base sm:text-lg leading-relaxed text-gray-body/90 dark:text-gray-300">
      {{ bodyText }}
    </p>

    <div class="mt-9 flex flex-wrap items-center gap-6">
      <button
        v-if="onGoHome"
        type="button"
        class="relative inline-flex items-center h-[54px] px-6 font-bold text-sm sm:text-base uppercase tracking-wider text-dark dark:text-light cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded-full bg-prime/35 dark:bg-prime/50 hover:bg-prime/50 dark:hover:bg-prime/70 transition-colors"
        @click="onGoHome"
      >
        BACK TO HOME
      </button>
      <AnimatedButton
        v-else
        to="/"
        label="BACK TO HOME"
      />
    </div>

    <nav
      aria-label="Helpful links"
      class="mt-12 pt-6 border-t border-gray-200 dark:border-gray-700 flex flex-wrap gap-x-7 gap-y-3 text-sm font-bold text-secondary dark:text-secondary-light"
    >
      <NuxtLink
        to="/portfolio/"
        class="hover:text-prime dark:hover:text-prime transition-colors"
      >
        Portfolio
      </NuxtLink>
      <NuxtLink
        to="/resume/"
        class="hover:text-prime dark:hover:text-prime transition-colors"
      >
        Resume
      </NuxtLink>
      <NuxtLink
        to="/shelf/"
        class="hover:text-prime dark:hover:text-prime transition-colors"
      >
        Shelf
      </NuxtLink>
    </nav>
  </section>
</template>
