<script setup lang="ts">
const { message, clearToast } = useToast()
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-250 ease-out"
      enter-from-class="opacity-0 translate-y-3"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-3"
    >
      <div
        v-if="message"
        role="status"
        aria-live="polite"
        class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-lg bg-dark dark:bg-prime text-white px-5 py-3.5 shadow-xl max-w-[calc(100vw-2rem)]"
      >
        <span class="text-sm sm:text-base font-medium">{{ message }}</span>
        <button
          type="button"
          class="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/20 transition-colors cursor-pointer"
          aria-label="Dismiss notification"
          @click="clearToast"
        >
          <AppIcon
            name="times"
            class="h-3.5 w-3.5"
          />
        </button>
      </div>
    </Transition>
  </Teleport>
</template>
