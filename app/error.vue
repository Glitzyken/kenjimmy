<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const statusCode = computed(() => props.error?.statusCode || 404)
const isNotFound = computed(() => statusCode.value === 404)

useSeoMeta({
  title: () =>
    isNotFound.value
      ? 'Page Not Found | Omonigho Kenneth Jimmy'
      : `Error ${statusCode.value} | Omonigho Kenneth Jimmy`,
  description: 'The page you are looking for could not be found on kenjimmy.xyz.',
  robots: 'noindex, nofollow',
})

function handleGoHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <NuxtLayout>
    <ErrorView
      :status-code="statusCode"
      :message="props.error?.statusMessage"
      :on-go-home="handleGoHome"
    />
  </NuxtLayout>
</template>
