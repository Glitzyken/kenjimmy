<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src: string
    alt?: string
    width?: string | number
    height?: string | number
  }>(),
  {
    alt: '',
    width: undefined,
    height: undefined,
  },
)

const safeSrc = computed(() => {
  const value = props.src?.trim() ?? ''
  if (value.startsWith('/') && !value.startsWith('//')) {
    return value
  }
  if (/^https?:\/\//i.test(value)) {
    return value
  }
  return ''
})
</script>

<template>
  <NuxtImg
    v-if="safeSrc"
    :src="safeSrc"
    :alt="alt"
    :width="width"
    :height="height"
    format="webp"
    sizes="480px sm:640px md:768px"
    loading="lazy"
    decoding="async"
  />
</template>
