<script setup lang="ts">
const colorMode = useColorMode()

const isDark = computed(() => colorMode.value === 'dark')

function toggleTheme() {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <ClientOnly>
    <button
      type="button"
      class="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-body dark:text-gold hover:text-prime dark:hover:text-prime transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime"
      :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
      :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
      @click="toggleTheme"
    >
      <AppIcon
        :name="isDark ? 'moon' : 'sun'"
        class="h-[18px] w-[18px]"
      />
    </button>
    <template #fallback>
      <span
        class="inline-flex h-8 w-8 items-center justify-center text-gray-body"
        aria-hidden="true"
      >
        <AppIcon
          name="sun"
          class="h-[18px] w-[18px]"
        />
      </span>
    </template>
  </ClientOnly>
</template>
