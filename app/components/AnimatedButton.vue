<script setup lang="ts">
const props = defineProps<{
  label: string
  to?: string
  href?: string
}>()

const { $gsap } = useNuxtApp()
const rootRef = ref<HTMLElement | null>(null)
const circleRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

const isExternal = computed(() => Boolean(props.href))

function animateIn() {
  const circle = circleRef.value
  if (!circle || !$gsap) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  $gsap.to(circle, {
    width: '100%',
    duration: 0.65,
    ease: 'elastic.out(1, 0.55)',
    overwrite: 'auto',
  })
}

function animateOut() {
  const circle = circleRef.value
  if (!circle || !$gsap) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  $gsap.to(circle, {
    width: '54px',
    duration: 0.35,
    ease: 'power2.out',
    overwrite: 'auto',
  })
}

onMounted(() => {
  if (!rootRef.value || !$gsap) return
  ctx = $gsap.context(() => {
    if (circleRef.value) {
      $gsap.set(circleRef.value, { width: '54px' })
    }
  }, rootRef.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
  ctx = null
})
</script>

<template>
  <span
    ref="rootRef"
    class="inline-block"
  >
    <NuxtLink
      v-if="to && !isExternal"
      :to="to"
      class="relative inline-flex items-center h-[54px] px-5 font-bold text-sm sm:text-base uppercase tracking-wider text-dark dark:text-light select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded-full"
      @mouseenter="animateIn"
      @mouseleave="animateOut"
      @focusin="animateIn"
      @focusout="animateOut"
    >
      <span
        ref="circleRef"
        class="pointer-events-none absolute left-0 top-0 h-[54px] w-[54px] rounded-full bg-prime/35 dark:bg-prime/50"
        aria-hidden="true"
      />
      <span class="relative z-10 whitespace-nowrap">{{ label }}</span>
    </NuxtLink>
    <a
      v-else-if="href"
      :href="href"
      target="_blank"
      rel="noopener noreferrer"
      class="relative inline-flex items-center h-[54px] px-5 font-bold text-sm sm:text-base uppercase tracking-wider text-dark dark:text-light select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded-full"
      @mouseenter="animateIn"
      @mouseleave="animateOut"
      @focusin="animateIn"
      @focusout="animateOut"
    >
      <span
        ref="circleRef"
        class="pointer-events-none absolute left-0 top-0 h-[54px] w-[54px] rounded-full bg-prime/35 dark:bg-prime/50"
        aria-hidden="true"
      />
      <span class="relative z-10 whitespace-nowrap">{{ label }}</span>
    </a>
  </span>
</template>
