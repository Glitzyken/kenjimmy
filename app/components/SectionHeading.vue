<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    as?: 'h1' | 'h2' | 'h3'
    compact?: boolean
  }>(),
  {
    subtitle: undefined,
    as: 'h2',
    compact: false,
  },
)
</script>

<template>
  <div :class="compact ? 'mb-5' : 'mb-8'">
    <component
      :is="as"
      :class="
        compact
          ? 'text-lg font-bold tracking-wide text-gray-body dark:text-light'
          : 'text-3xl sm:text-4xl font-bold text-gray-body dark:text-light leading-tight'
      "
    >
      {{ title }}
    </component>
    <p
      v-if="subtitle"
      class="mt-2 text-base sm:text-lg text-gray-body/90 dark:text-gray-300"
    >
      {{ subtitle }}
    </p>
    <div
      class="mt-3 flex items-center"
      aria-hidden="true"
    >
      <span class="h-2 w-2 rounded-full bg-prime shrink-0" />
      <span class="h-[2.5px] w-28 sm:w-36 bg-prime -ml-0.5" />
    </div>
  </div>
</template>
